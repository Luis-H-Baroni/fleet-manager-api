import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { ModelRepositoryInterface } from '../../domain/interfaces/model-repository.interface';

@Injectable()
export class ListModelsUseCase {
  constructor(
    @Inject('ModelRepositoryInterface')
    private readonly modelRepo: ModelRepositoryInterface,
  ) {}

  async execute() {
    const models = await this.modelRepo.findAll();
    return Result.ok(models);
  }
}
