import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { BrandRepositoryInterface } from '../../domain/interfaces/brand-repository.interface';
import { Brand } from '../../domain/entities/brand';
import { BrandNotFoundError } from '../../domain/errors/brand-not-found.error';
import { DuplicateBrandNameError } from '../../domain/errors/duplicate-brand-name.error';

export interface UpdateBrandInput {
  id: string;
  name?: string;
}

@Injectable()
export class UpdateBrandUseCase {
  constructor(
    @Inject('BrandRepositoryInterface')
    private readonly brandRepo: BrandRepositoryInterface,
  ) {}

  async execute(input: UpdateBrandInput) {
    const brand = await this.brandRepo.findById(input.id);
    if (!brand) {
      return Result.fail(new BrandNotFoundError(input.id));
    }

    if (input.name && input.name !== brand.name) {
      const existingWithName = await this.brandRepo.findByName(input.name);
      if (existingWithName) {
        return Result.fail(new DuplicateBrandNameError(input.name));
      }
    }

    const updated = new Brand(
      brand.id,
      input.name ?? brand.name,
      brand.createdBy,
      brand.createdAt,
      new Date(),
    );

    const saved = await this.brandRepo.save(updated);
    return Result.ok(saved);
  }
}
