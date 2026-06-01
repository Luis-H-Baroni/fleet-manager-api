import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../common/result/result';
import { ModelRepositoryInterface } from '../../domain/repositories/model-repository.interface';
import { Model } from '../../domain/entities/model';
import { ModelNotFoundError } from '../../../../common/errors/model-not-found.error';
import { DuplicateModelNameError } from '../../../../common/errors/duplicate-model-name.error';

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
  ) {}

  async execute(input: UpdateModelInput) {
    const model = await this.modelRepo.findById(input.id);
    if (!model) {
      return Result.fail(new ModelNotFoundError(input.id));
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
