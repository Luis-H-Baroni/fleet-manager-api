import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PinoLogger } from 'nestjs-pino';
import { MongoClient, Db } from 'mongodb';
import {
  AuditServiceInterface,
  AuditEntry,
} from '../../application/interfaces/audit-service.interface';

@Injectable()
export class MongoAuditService implements AuditServiceInterface, OnModuleInit {
  private db: Db | null = null;

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(MongoAuditService.name);
  }

  async onModuleInit() {
    try {
      const uri = this.configService.get<string>(
        'MONGODB_URI',
        'mongodb://localhost:27017',
      );
      const dbName = this.configService.get<string>(
        'MONGODB_DB',
        'fleet_audit',
      );
      const client = new MongoClient(uri);
      await client.connect();
      this.db = client.db(dbName);
      this.logger.info('MongoDB audit connected');
    } catch (error) {
      this.logger.warn(
        'MongoDB connection failed - audit will be disabled',
        error,
      );
    }
  }

  async log(entry: AuditEntry): Promise<void> {
    if (!this.db) {
      this.logger.warn('Audit log skipped - MongoDB not connected');
      return;
    }

    try {
      await this.db.collection('audit_logs').insertOne({
        ...entry,
        loggedAt: new Date(),
      });
    } catch (error) {
      this.logger.error('Failed to write audit log', error);
    }
  }
}
