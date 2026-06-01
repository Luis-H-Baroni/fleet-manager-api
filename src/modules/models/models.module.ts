import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModelOrmEntity } from './infrastructure/persistence/model.orm-entity';
import { TypeOrmModelRepository } from './infrastructure/persistence/typeorm-model.repository';
import { ModelsController } from './presentation/models.controller';
import { CreateModelUseCase } from './application/use-cases/create-model.use-case';
import { ListModelsUseCase } from './application/use-cases/list-models.use-case';
import { GetModelUseCase } from './application/use-cases/get-model.use-case';
import { UpdateModelUseCase } from './application/use-cases/update-model.use-case';
import { DeleteModelUseCase } from './application/use-cases/delete-model.use-case';

@Module({
  imports: [TypeOrmModule.forFeature([ModelOrmEntity])],
  controllers: [ModelsController],
  providers: [
    CreateModelUseCase,
    ListModelsUseCase,
    GetModelUseCase,
    UpdateModelUseCase,
    DeleteModelUseCase,
    {
      provide: 'ModelRepositoryInterface',
      useClass: TypeOrmModelRepository,
    },
  ],
})
export class ModelsModule {}
