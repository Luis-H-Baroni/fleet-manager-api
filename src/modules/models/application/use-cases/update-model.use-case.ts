import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { ModelRepositoryInterface } from '../../domain/interfaces/model-repository.interface';
import { BrandRepositoryInterface } from '../../../brands/domain/interfaces/brand-repository.interface';
import { Model } from '../../domain/entities/model';
import { ModelNotFoundError } from '../../domain/errors/model-not-found.error';
import { DuplicateModelNameError } from '../../domain/errors/duplicate-model-name.error';
import { BrandNotFoundError } from '../../../brands/domain/errors/brand-not-found.error';

export interface UpdateModelInput {
  id: string;
  name?: string;
  brandId?: string;
}

@Injectable()
export class UpdateModelUseCase {
  constructor(
    @Inject('ModelRepositoryInterface')
    private readonly modelRepo: ModelRepositoryInterface,
    @Inject('BrandRepositoryInterface')
    private readonly brandRepo: BrandRepositoryInterface,
  ) {}

  async execute(input: UpdateModelInput) {
    const model = await this.modelRepo.findById(input.id);
    if (!model) {
      return Result.fail(new ModelNotFoundError(input.id));
    }

    if (input.brandId) {
      const brand = await this.brandRepo.findById(input.brandId);
      if (!brand) {
        return Result.fail(new BrandNotFoundError(input.brandId));
      }
    }

    if (input.name && input.name !== model.name) {
      const existingWithName = await this.modelRepo.findByName(input.name);
      if (existingWithName) {
        return Result.fail(new DuplicateModelNameError(input.name));
      }
    }

    const updated = new Model(
      model.id,
      input.name ?? model.name,
      input.brandId ?? model.brandId,
      model.createdBy,
      model.createdAt,
      new Date(),
    );

    const saved = await this.modelRepo.save(updated);
    return Result.ok(saved);
  }
}
