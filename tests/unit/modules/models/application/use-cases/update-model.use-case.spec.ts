import { UpdateModelUseCase } from '@src/modules/models/application/use-cases/update-model.use-case';
import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { Model } from '@src/modules/models/domain/entities/model';
import { ModelNotFoundError } from '@src/modules/models/domain/errors/model-not-found.error';
import { DuplicateModelNameError } from '@src/modules/models/domain/errors/duplicate-model-name.error';

describe('UpdateModelUseCase', () => {
  let useCase: UpdateModelUseCase;
  let modelRepo: jest.Mocked<ModelRepositoryInterface>;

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
    useCase = new UpdateModelUseCase(modelRepo);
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
});
