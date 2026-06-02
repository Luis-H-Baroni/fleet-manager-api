import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { BrandRepositoryInterface } from '../../domain/interfaces/brand-repository.interface';
import { BrandNotFoundError } from '../../domain/errors/brand-not-found.error';

export interface GetBrandInput {
  id: string;
}

@Injectable()
export class GetBrandUseCase {
  constructor(
    @Inject('BrandRepositoryInterface')
    private readonly brandRepo: BrandRepositoryInterface,
  ) {}

  async execute(input: GetBrandInput) {
    const brand = await this.brandRepo.findById(input.id);
    if (!brand) {
      return Result.fail(new BrandNotFoundError(input.id));
    }
    return Result.ok(brand);
  }
}
