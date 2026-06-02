import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { BrandRepositoryInterface } from '../../domain/interfaces/brand-repository.interface';
import { ModelRepositoryInterface } from '../../../models/domain/interfaces/model-repository.interface';
import { BrandNotFoundError } from '../../domain/errors/brand-not-found.error';
import { BrandHasModelsError } from '../../domain/errors/brand-has-models.error';

export interface DeleteBrandInput {
  id: string;
}

@Injectable()
export class DeleteBrandUseCase {
  constructor(
    @Inject('BrandRepositoryInterface')
    private readonly brandRepo: BrandRepositoryInterface,
    @Inject('ModelRepositoryInterface')
    private readonly modelRepo: ModelRepositoryInterface,
  ) {}

  async execute(input: DeleteBrandInput) {
    const brand = await this.brandRepo.findById(input.id);
    if (!brand) {
      return Result.fail(new BrandNotFoundError(input.id));
    }

    const hasModels = await this.modelRepo.existsByBrandId(input.id);
    if (hasModels) {
      return Result.fail(new BrandHasModelsError());
    }

    await this.brandRepo.delete(input.id);
    return Result.ok(null);
  }
}
