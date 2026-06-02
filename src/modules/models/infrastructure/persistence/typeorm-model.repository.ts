import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Model } from '../../domain/entities/model';
import { ModelRepositoryInterface } from '../../domain/interfaces/model-repository.interface';
import { ModelOrmEntity } from './model.orm-entity';
import { ModelMapper } from './model.mapper';

@Injectable()
export class TypeOrmModelRepository implements ModelRepositoryInterface {
  constructor(
    @InjectRepository(ModelOrmEntity)
    private readonly ormRepo: Repository<ModelOrmEntity>,
  ) {}

  async save(model: Model): Promise<Model> {
    const orm = ModelMapper.toOrm(model);
    const saved = await this.ormRepo.save(orm);
    return ModelMapper.toDomain(saved);
  }

  async findById(id: string): Promise<Model | null> {
    const orm = await this.ormRepo.findOne({ where: { id } });
    return orm ? ModelMapper.toDomain(orm) : null;
  }

  async findAll(): Promise<Model[]> {
    const orms = await this.ormRepo.find();
    return orms.map((orm) => ModelMapper.toDomain(orm));
  }

  async findByName(name: string): Promise<Model | null> {
    const orm = await this.ormRepo.findOne({ where: { name } });
    return orm ? ModelMapper.toDomain(orm) : null;
  }

  async delete(id: string): Promise<void> {
    await this.ormRepo.delete(id);
  }

  async hasVehiclesByModelId(modelId: string): Promise<boolean> {
    const count = await this.ormRepo.manager.query(
      `SELECT COUNT(*) AS cnt FROM vehicles WHERE model_id = @0`,
      [modelId],
    );
    return count[0].cnt > 0;
  }

  async findByBrandId(brandId: string): Promise<Model[]> {
    const orms = await this.ormRepo.find({ where: { brand_id: brandId } });
    return orms.map((orm) => ModelMapper.toDomain(orm));
  }

  async existsByBrandId(brandId: string): Promise<boolean> {
    const count = await this.ormRepo.count({
      where: { brand_id: brandId },
    });
    return count > 0;
  }
}
