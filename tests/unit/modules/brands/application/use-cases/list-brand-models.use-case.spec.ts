import { ListBrandModelsUseCase } from '@src/modules/brands/application/use-cases/list-brand-models.use-case';
import { BrandRepositoryInterface } from '@src/modules/brands/domain/interfaces/brand-repository.interface';
import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { Brand } from '@src/modules/brands/domain/entities/brand';
import { Model } from '@src/modules/models/domain/entities/model';
import { BrandNotFoundError } from '@src/modules/brands/domain/errors/brand-not-found.error';

describe('ListBrandModelsUseCase', () => {
  let useCase: ListBrandModelsUseCase;
  let brandRepo: jest.Mocked<BrandRepositoryInterface>;
  let modelRepo: jest.Mocked<ModelRepositoryInterface>;

  beforeEach(() => {
    brandRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByName: jest.fn(),
      delete: jest.fn(),
    };
    modelRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByName: jest.fn(),
      delete: jest.fn(),
      hasVehiclesByModelId: jest.fn(),
      findByBrandId: jest.fn(),
      existsByBrandId: jest.fn(),
    };
    useCase = new ListBrandModelsUseCase(brandRepo, modelRepo);
  });

  it('should return models for a brand', async () => {
    const brand = new Brand('uuid-1', 'Honda', 'user', new Date(), new Date());
    brandRepo.findById.mockResolvedValue(brand);
    const models = [
      new Model('m-1', 'Civic', 'uuid-1', 'user', new Date(), new Date()),
      new Model('m-2', 'Accord', 'uuid-1', 'user', new Date(), new Date()),
    ];
    modelRepo.findByBrandId.mockResolvedValue(models);

    const result = await useCase.execute({ brandId: 'uuid-1' });

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toHaveLength(2);
    expect(result.getValue()[0].name).toBe('Civic');
  });

  it('should return BrandNotFoundError when brand does not exist', async () => {
    brandRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ brandId: 'uuid-x' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(BrandNotFoundError);
  });

  it('should return empty list when brand has no models', async () => {
    const brand = new Brand('uuid-1', 'Honda', 'user', new Date(), new Date());
    brandRepo.findById.mockResolvedValue(brand);
    modelRepo.findByBrandId.mockResolvedValue([]);

    const result = await useCase.execute({ brandId: 'uuid-1' });

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toHaveLength(0);
  });
});
