import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { BrandRepositoryInterface } from '../../domain/interfaces/brand-repository.interface';

@Injectable()
export class ListBrandsUseCase {
  constructor(
    @Inject('BrandRepositoryInterface')
    private readonly brandRepo: BrandRepositoryInterface,
  ) {}

  async execute() {
    const brands = await this.brandRepo.findAll();
    return Result.ok(brands);
  }
}
