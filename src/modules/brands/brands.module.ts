import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrandOrmEntity } from './infrastructure/persistence/brand.orm-entity';
import { TypeOrmBrandRepository } from './infrastructure/persistence/typeorm-brand.repository';
import { ModelOrmEntity } from '../models/infrastructure/persistence/model.orm-entity';
import { TypeOrmModelRepository } from '../models/infrastructure/persistence/typeorm-model.repository';
import { BrandsController } from './presentation/brands.controller';
import { CreateBrandUseCase } from './application/use-cases/create-brand.use-case';
import { ListBrandsUseCase } from './application/use-cases/list-brands.use-case';
import { GetBrandUseCase } from './application/use-cases/get-brand.use-case';
import { UpdateBrandUseCase } from './application/use-cases/update-brand.use-case';
import { DeleteBrandUseCase } from './application/use-cases/delete-brand.use-case';
import { ListBrandModelsUseCase } from './application/use-cases/list-brand-models.use-case';

@Module({
  imports: [TypeOrmModule.forFeature([BrandOrmEntity, ModelOrmEntity])],
  controllers: [BrandsController],
  providers: [
    CreateBrandUseCase,
    ListBrandsUseCase,
    GetBrandUseCase,
    UpdateBrandUseCase,
    DeleteBrandUseCase,
    ListBrandModelsUseCase,
    {
      provide: 'BrandRepositoryInterface',
      useClass: TypeOrmBrandRepository,
    },
    {
      provide: 'ModelRepositoryInterface',
      useClass: TypeOrmModelRepository,
    },
  ],
})
export class BrandsModule {}
