import { CacheServiceInterface } from '@src/shared/application/interfaces/cache-service.interface';

export class InMemoryCacheService implements CacheServiceInterface {
  private cache = new Map<string, any>();

  async get<T>(key: string): Promise<T | null> {
    return (this.cache.get(key) as T) ?? null;
  }

  async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    !ttl;
    this.cache.set(key, value);
  }

  async del(key: string): Promise<void> {
    this.cache.delete(key);
  }

  has(key: string): boolean {
    return this.cache.has(key);
  }

  clear(): void {
    this.cache.clear();
  }
}
