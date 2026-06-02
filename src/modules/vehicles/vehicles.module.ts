import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehicleOrmEntity } from './infrastructure/persistence/vehicle.orm-entity';
import { TypeOrmVehicleRepository } from './infrastructure/persistence/typeorm-vehicle.repository';
import { RedisCacheService } from '../../shared/infrastructure/cache/redis-cache.service';
import { TypeOrmModelRepository } from '../models/infrastructure/persistence/typeorm-model.repository';
import { ModelOrmEntity } from '../models/infrastructure/persistence/model.orm-entity';
import { VehiclesController } from './presentation/vehicles.controller';
import { CreateVehicleUseCase } from './application/use-cases/create-vehicle.use-case';
import { ListVehiclesUseCase } from './application/use-cases/list-vehicles.use-case';
import { GetVehicleUseCase } from './application/use-cases/get-vehicle.use-case';
import { UpdateVehicleUseCase } from './application/use-cases/update-vehicle.use-case';
import { DeleteVehicleUseCase } from './application/use-cases/delete-vehicle.use-case';
import { RabbitMQEventPublisher } from '../../shared/infrastructure/messaging/rabbitmq-event-publisher';

@Module({
  imports: [TypeOrmModule.forFeature([VehicleOrmEntity, ModelOrmEntity])],
  controllers: [VehiclesController],
  providers: [
    CreateVehicleUseCase,
    ListVehiclesUseCase,
    GetVehicleUseCase,
    UpdateVehicleUseCase,
    DeleteVehicleUseCase,
    {
      provide: 'VehicleRepositoryInterface',
      useClass: TypeOrmVehicleRepository,
    },
    {
      provide: 'ModelRepositoryInterface',
      useClass: TypeOrmModelRepository,
    },
    {
      provide: 'CacheServiceInterface',
      useClass: RedisCacheService,
    },
    {
      provide: 'EventPublisherInterface',
      useClass: RabbitMQEventPublisher,
    },
  ],
})
export class VehiclesModule {}
