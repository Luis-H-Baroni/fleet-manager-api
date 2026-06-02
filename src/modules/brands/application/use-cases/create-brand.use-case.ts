import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Result } from '../../../../shared/result/result';
import { BrandRepositoryInterface } from '../../domain/interfaces/brand-repository.interface';
import { Brand } from '../../domain/entities/brand';
import { DuplicateBrandNameError } from '../../domain/errors/duplicate-brand-name.error';

export interface CreateBrandInput {
  name: string;
  createdBy: string;
}

@Injectable()
export class CreateBrandUseCase {
  constructor(
    @Inject('BrandRepositoryInterface')
    private readonly brandRepo: BrandRepositoryInterface,
  ) {}

  async execute(input: CreateBrandInput) {
    const existing = await this.brandRepo.findByName(input.name);
    if (existing) {
      return Result.fail(new DuplicateBrandNameError(input.name));
    }

    const now = new Date();
    const brand = new Brand(uuidv4(), input.name, input.createdBy, now, now);
    const saved = await this.brandRepo.save(brand);
    return Result.ok(saved);
  }
}
