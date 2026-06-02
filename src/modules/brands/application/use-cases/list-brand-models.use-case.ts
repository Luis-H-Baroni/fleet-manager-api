import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { BrandRepositoryInterface } from '../../domain/interfaces/brand-repository.interface';
import { ModelRepositoryInterface } from '../../../models/domain/interfaces/model-repository.interface';
import { BrandNotFoundError } from '../../domain/errors/brand-not-found.error';

export interface ListBrandModelsInput {
  brandId: string;
}

@Injectable()
export class ListBrandModelsUseCase {
  constructor(
    @Inject('BrandRepositoryInterface')
    private readonly brandRepo: BrandRepositoryInterface,
    @Inject('ModelRepositoryInterface')
    private readonly modelRepo: ModelRepositoryInterface,
  ) {}

  async execute(input: ListBrandModelsInput) {
    const brand = await this.brandRepo.findById(input.brandId);
    if (!brand) {
      return Result.fail(new BrandNotFoundError(input.brandId));
    }

    const models = await this.modelRepo.findByBrandId(input.brandId);
    return Result.ok(models);
  }
}
