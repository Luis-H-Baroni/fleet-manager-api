import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PinoLogger } from 'nestjs-pino';
import { createClient, RedisClientType } from 'redis';
import { CacheServiceInterface } from '../../application/interfaces/cache-service.interface';

@Injectable()
export class RedisCacheService implements CacheServiceInterface {
  private readonly client: RedisClientType;
  private readonly ttl: number;
  private connected = false;

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(RedisCacheService.name);
    this.ttl = this.configService.get<number>('REDIS_TTL', 300);
    this.client = createClient({
      socket: {
        host: this.configService.get<string>('REDIS_HOST', 'localhost'),
        port: this.configService.get<number>('REDIS_PORT', 6379),
      },
      password: this.configService.get<string>('REDIS_PASSWORD', ''),
    }) as RedisClientType;

    this.client.on('error', (err) => {
      this.connected = false;
      this.logger.error('Redis connection error', err);
    });

    this.client.on('connect', () => {
      this.connected = true;
      this.logger.info('Redis connected');
    });

    this.client.connect().catch((err) => {
      this.logger.warn(
        'Failed to connect to Redis, cache will be disabled',
        err,
      );
    });
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      if (!this.connected) return null;
      const data = await this.client.get(key);
      if (!data || typeof data !== 'string') return null;
      return JSON.parse(data) as T;
    } catch (error) {
      this.logger.warn(`Cache GET failed for key ${key}`, error);
      return null;
    }
  }

  async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    try {
      if (!this.connected) return;
      await this.client.set(key, JSON.stringify(value), {
        EX: ttl ?? this.ttl,
      });
    } catch (error) {
      this.logger.warn(`Cache SET failed for key ${key}`, error);
    }
  }

  async del(key: string): Promise<void> {
    try {
      if (!this.connected) return;
      await this.client.del(key);
    } catch (error) {
      this.logger.warn(`Cache DEL failed for key ${key}`, error);
    }
  }
}
