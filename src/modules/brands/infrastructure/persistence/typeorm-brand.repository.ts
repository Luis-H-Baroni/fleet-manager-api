import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from '../../domain/entities/brand';
import { BrandRepositoryInterface } from '../../domain/interfaces/brand-repository.interface';
import { BrandOrmEntity } from './brand.orm-entity';
import { BrandMapper } from './brand.mapper';

@Injectable()
export class TypeOrmBrandRepository implements BrandRepositoryInterface {
  constructor(
    @InjectRepository(BrandOrmEntity)
    private readonly ormRepo: Repository<BrandOrmEntity>,
  ) {}

  async save(brand: Brand): Promise<Brand> {
    const orm = BrandMapper.toOrm(brand);
    const saved = await this.ormRepo.save(orm);
    return BrandMapper.toDomain(saved);
  }

  async findById(id: string): Promise<Brand | null> {
    const orm = await this.ormRepo.findOne({ where: { id } });
    return orm ? BrandMapper.toDomain(orm) : null;
  }

  async findAll(): Promise<Brand[]> {
    const orms = await this.ormRepo.find();
    return orms.map((orm) => BrandMapper.toDomain(orm));
  }

  async findByName(name: string): Promise<Brand | null> {
    const orm = await this.ormRepo.findOne({ where: { name } });
    return orm ? BrandMapper.toDomain(orm) : null;
  }

  async delete(id: string): Promise<void> {
    await this.ormRepo.delete(id);
  }
}
