import { UpdateModelUseCase } from '@src/modules/models/application/use-cases/update-model.use-case';
import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { BrandRepositoryInterface } from '@src/modules/brands/domain/interfaces/brand-repository.interface';
import { Model } from '@src/modules/models/domain/entities/model';
import { Brand } from '@src/modules/brands/domain/entities/brand';
import { ModelNotFoundError } from '@src/modules/models/domain/errors/model-not-found.error';
import { DuplicateModelNameError } from '@src/modules/models/domain/errors/duplicate-model-name.error';
import { BrandNotFoundError } from '@src/modules/brands/domain/errors/brand-not-found.error';

describe('UpdateModelUseCase', () => {
  let useCase: UpdateModelUseCase;
  let modelRepo: jest.Mocked<ModelRepositoryInterface>;
  let brandRepo: jest.Mocked<BrandRepositoryInterface>;

  const existingModel = new Model(
    'uuid-1',
    'Civic',
    null,
    'user',
    new Date(),
    new Date(),
  );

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
    useCase = new UpdateModelUseCase(modelRepo, brandRepo);
  });

  it('should update model name successfully', async () => {
    modelRepo.findById.mockResolvedValue(existingModel);
    modelRepo.findByName.mockResolvedValue(null);
    const updated = new Model(
      'uuid-1',
      'Civic EX',
      null,
      'user',
      existingModel.createdAt,
      new Date(),
    );
    modelRepo.save.mockResolvedValue(updated);

    const result = await useCase.execute({ id: 'uuid-1', name: 'Civic EX' });

    expect(result.isOk()).toBe(true);
    expect(result.getValue().name).toBe('Civic EX');
  });

  it('should return ModelNotFoundError when model does not exist', async () => {
    modelRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'uuid-x', name: 'New' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(ModelNotFoundError);
  });

  it('should return DuplicateModelNameError when new name already exists', async () => {
    modelRepo.findById.mockResolvedValue(existingModel);
    modelRepo.findByName.mockResolvedValue(
      new Model('uuid-2', 'Corolla', null, 'user', new Date(), new Date()),
    );

    const result = await useCase.execute({ id: 'uuid-1', name: 'Corolla' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateModelNameError);
  });

  it('should allow updating to the same name', async () => {
    modelRepo.findById.mockResolvedValue(existingModel);
    modelRepo.findByName.mockResolvedValue(existingModel);
    modelRepo.save.mockResolvedValue(existingModel);

    const result = await useCase.execute({ id: 'uuid-1', name: 'Civic' });

    expect(result.isOk()).toBe(true);
  });

  it('should update brandId with valid brand', async () => {
    const brand = new Brand('brand-1', 'Honda', 'user', new Date(), new Date());
    brandRepo.findById.mockResolvedValue(brand);
    modelRepo.findById.mockResolvedValue(existingModel);
    const updated = new Model(
      'uuid-1',
      'Civic',
      'brand-1',
      'user',
      existingModel.createdAt,
      new Date(),
    );
    modelRepo.save.mockResolvedValue(updated);

    const result = await useCase.execute({
      id: 'uuid-1',
      brandId: 'brand-1',
    });

    expect(result.isOk()).toBe(true);
    expect(result.getValue().brandId).toBe('brand-1');
  });

  it('should return BrandNotFoundError when brandId does not exist', async () => {
    brandRepo.findById.mockResolvedValue(null);
    modelRepo.findById.mockResolvedValue(existingModel);

    const result = await useCase.execute({
      id: 'uuid-1',
      brandId: 'non-existent-brand',
    });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(BrandNotFoundError);
    expect(modelRepo.save).not.toHaveBeenCalled();
  });
});
