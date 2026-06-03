import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_INTERCEPTOR, APP_FILTER, APP_GUARD } from '@nestjs/core';
import { LoggerModule } from 'nestjs-pino';
import { ClassSerializerInterceptor } from '@nestjs/common';
import { getDatabaseConfig } from './shared/infrastructure/config/database.config';
import { getLoggerConfig } from './shared/infrastructure/config/logger.config';
import { ResultInterceptor } from './shared/presentation/interceptors/result.interceptor';
import { AuditInterceptor } from './shared/presentation/interceptors/audit.interceptor';
import { ExceptionFilter } from './shared/presentation/filters/exception.filter';
import { AuthModule } from './modules/auth/auth.module';
import { JwtAuthGuard } from './modules/auth/infrastructure/guards/jwt-auth.guard';
import { ModelsModule } from './modules/models/models.module';
import { VehiclesModule } from './modules/vehicles/vehicles.module';
import { BrandsModule } from './modules/brands/brands.module';
import { MongoAuditService } from './shared/infrastructure/audit/mongo-audit.service';

@Module({
  imports: [
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        getLoggerConfig(configService),
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: getDatabaseConfig,
    }),
    AuthModule,
    ModelsModule,
    VehiclesModule,
    BrandsModule,
  ],
  providers: [
    { provide: APP_INTERCEPTOR, useClass: ClassSerializerInterceptor },
    { provide: APP_INTERCEPTOR, useClass: ResultInterceptor },
    { provide: APP_INTERCEPTOR, useClass: AuditInterceptor },
    { provide: APP_FILTER, useClass: ExceptionFilter },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: 'AuditServiceInterface', useClass: MongoAuditService },
  ],
})
export class AppModule {}
