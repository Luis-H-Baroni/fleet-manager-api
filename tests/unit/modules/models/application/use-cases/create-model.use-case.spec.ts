import { CreateModelUseCase } from '@src/modules/models/application/use-cases/create-model.use-case';
import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { BrandRepositoryInterface } from '@src/modules/brands/domain/interfaces/brand-repository.interface';
import { DuplicateModelNameError } from '@src/modules/models/domain/errors/duplicate-model-name.error';
import { BrandNotFoundError } from '@src/modules/brands/domain/errors/brand-not-found.error';
import { Brand } from '@src/modules/brands/domain/entities/brand';
import { Model } from '@src/modules/models/domain/entities/model';

jest.mock('uuid', () => ({ v4: () => 'uuid-1' }));

describe('CreateModelUseCase', () => {
  let useCase: CreateModelUseCase;
  let modelRepo: jest.Mocked<ModelRepositoryInterface>;
  let brandRepo: jest.Mocked<BrandRepositoryInterface>;

  beforeEach(() => {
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
    brandRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByName: jest.fn(),
      delete: jest.fn(),
    };
    useCase = new CreateModelUseCase(modelRepo, brandRepo);
  });

  it('should create a model successfully', async () => {
    const savedModel = new Model(
      'uuid-1',
      'Civic',
      null,
      'user-id',
      new Date(),
      new Date(),
    );
    modelRepo.findByName.mockResolvedValue(null);
    modelRepo.save.mockResolvedValue(savedModel);

    const result = await useCase.execute({
      name: 'Civic',
      createdBy: 'user-id',
    });

    expect(result.isOk()).toBe(true);
    expect(result.getValue().name).toBe('Civic');
    expect(modelRepo.save).toHaveBeenCalledTimes(1);
  });

  it('should create a model with valid brandId', async () => {
    const brand = new Brand('brand-1', 'Honda', 'user', new Date(), new Date());
    const savedModel = new Model(
      'uuid-1',
      'Civic',
      'brand-1',
      'user-id',
      new Date(),
      new Date(),
    );
    brandRepo.findById.mockResolvedValue(brand);
    modelRepo.findByName.mockResolvedValue(null);
    modelRepo.save.mockResolvedValue(savedModel);

    const result = await useCase.execute({
      name: 'Civic',
      brandId: 'brand-1',
      createdBy: 'user-id',
    });

    expect(result.isOk()).toBe(true);
    expect(result.getValue().brandId).toBe('brand-1');
  });

  it('should return BrandNotFoundError when brandId does not exist', async () => {
    brandRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({
      name: 'Civic',
      brandId: 'non-existent-brand',
      createdBy: 'user-id',
    });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(BrandNotFoundError);
    expect(modelRepo.save).not.toHaveBeenCalled();
  });

  it('should return DuplicateModelNameError when name exists', async () => {
    modelRepo.findByName.mockResolvedValue(
      new Model('uuid-existing', 'Civic', null, 'user', new Date(), new Date()),
    );

    const result = await useCase.execute({
      name: 'Civic',
      createdBy: 'user-id',
    });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateModelNameError);
    expect(modelRepo.save).not.toHaveBeenCalled();
  });
});
