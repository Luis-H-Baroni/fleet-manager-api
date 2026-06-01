import { Injectable, Inject } from '@nestjs/common';
import { v7 as uuidv7 } from 'uuid';
import { Result } from '../../../../common/result/result';
import { ModelRepositoryInterface } from '../../domain/repositories/model-repository.interface';
import { Model } from '../../domain/entities/model';
import { DuplicateModelNameError } from '../../../../common/errors/duplicate-model-name.error';

export interface CreateModelInput {
  name: string;
  brandId?: string;
  createdBy: string;
}

@Injectable()
export class CreateModelUseCase {
  constructor(
    @Inject('ModelRepositoryInterface')
    private readonly modelRepo: ModelRepositoryInterface,
  ) {}

  async execute(input: CreateModelInput) {
    const existing = await this.modelRepo.findByName(input.name);
    if (existing) {
      return Result.fail(new DuplicateModelNameError(input.name));
    }

    const now = new Date();
    const model = new Model(
      uuidv7(),
      input.name,
      input.brandId ?? null,
      input.createdBy,
      now,
      now,
    );

    const saved = await this.modelRepo.save(model);
    return Result.ok(saved);
  }
}
