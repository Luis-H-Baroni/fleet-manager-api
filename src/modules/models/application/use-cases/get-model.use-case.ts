import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { ModelRepositoryInterface } from '../../domain/interfaces/model-repository.interface';
import { ModelNotFoundError } from '../../domain/errors/model-not-found.error';

export interface GetModelInput {
  id: string;
}

@Injectable()
export class GetModelUseCase {
  constructor(
    @Inject('ModelRepositoryInterface')
    private readonly modelRepo: ModelRepositoryInterface,
  ) {}

  async execute(input: GetModelInput) {
    const model = await this.modelRepo.findById(input.id);
    if (!model) {
      return Result.fail(new ModelNotFoundError(input.id));
    }
    return Result.ok(model);
  }
}
