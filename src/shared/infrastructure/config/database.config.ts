import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

export const getDatabaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'mssql',
  host: configService.get<string>('DB_HOST'),
  port: parseInt(configService.get<string>('DB_PORT')),
  database: configService.get<string>('DB_NAME'),
  username: configService.get<string>('DB_USER'),
  password: configService.get<string>('DB_PASSWORD'),
  entities: [__dirname + '/../../../**/*.orm-entity{.ts,.js}'],
  migrations: [__dirname + '/../../../database/migrations/*{.ts,.js}'],
  synchronize: false,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
});
