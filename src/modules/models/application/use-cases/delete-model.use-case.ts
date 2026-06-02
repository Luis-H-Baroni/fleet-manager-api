import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { ModelRepositoryInterface } from '../../domain/interfaces/model-repository.interface';
import { ModelNotFoundError } from '../../domain/errors/model-not-found.error';
import { ModelHasVehiclesError } from '../../domain/errors/model-has-vehicles.error';

export interface DeleteModelInput {
  id: string;
}

@Injectable()
export class DeleteModelUseCase {
  constructor(
    @Inject('ModelRepositoryInterface')
    private readonly modelRepo: ModelRepositoryInterface,
  ) {}

  async execute(input: DeleteModelInput) {
    const model = await this.modelRepo.findById(input.id);
    if (!model) {
      return Result.fail(new ModelNotFoundError(input.id));
    }

    const hasVehicles = await this.modelRepo.hasVehiclesByModelId(input.id);
    if (hasVehicles) {
      return Result.fail(new ModelHasVehiclesError());
    }

    await this.modelRepo.delete(input.id);
    return Result.ok(null);
  }
}
