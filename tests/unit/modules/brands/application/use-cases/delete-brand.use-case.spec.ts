import { DeleteBrandUseCase } from '@src/modules/brands/application/use-cases/delete-brand.use-case';
import { BrandRepositoryInterface } from '@src/modules/brands/domain/interfaces/brand-repository.interface';
import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { Brand } from '@src/modules/brands/domain/entities/brand';
import { BrandNotFoundError } from '@src/modules/brands/domain/errors/brand-not-found.error';
import { BrandHasModelsError } from '@src/modules/brands/domain/errors/brand-has-models.error';

describe('DeleteBrandUseCase', () => {
  let useCase: DeleteBrandUseCase;
  let brandRepo: jest.Mocked<BrandRepositoryInterface>;
  let modelRepo: jest.Mocked<ModelRepositoryInterface>;

  const existingBrand = new Brand(
    'uuid-1',
    'Honda',
    'user',
    new Date(),
    new Date(),
  );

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
    useCase = new DeleteBrandUseCase(brandRepo, modelRepo);
  });

  it('should delete brand without models', async () => {
    brandRepo.findById.mockResolvedValue(existingBrand);
    modelRepo.existsByBrandId.mockResolvedValue(false);

    const result = await useCase.execute({ id: 'uuid-1' });

    expect(result.isOk()).toBe(true);
    expect(brandRepo.delete).toHaveBeenCalledWith('uuid-1');
  });

  it('should return BrandNotFoundError when brand does not exist', async () => {
    brandRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'uuid-x' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(BrandNotFoundError);
  });

  it('should return BrandHasModelsError when brand has models', async () => {
    brandRepo.findById.mockResolvedValue(existingBrand);
    modelRepo.existsByBrandId.mockResolvedValue(true);

    const result = await useCase.execute({ id: 'uuid-1' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(BrandHasModelsError);
    expect(brandRepo.delete).not.toHaveBeenCalled();
  });
});
