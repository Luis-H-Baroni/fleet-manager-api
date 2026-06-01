import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../common/result/result';
import { ModelRepositoryInterface } from '../../domain/repositories/model-repository.interface';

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
