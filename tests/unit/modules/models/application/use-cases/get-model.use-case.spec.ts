import { GetModelUseCase } from '@src/modules/models/application/use-cases/get-model.use-case';
import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { Model } from '@src/modules/models/domain/entities/model';
import { ModelNotFoundError } from '@src/modules/models/domain/errors/model-not-found.error';

describe('GetModelUseCase', () => {
  let useCase: GetModelUseCase;
  let modelRepo: jest.Mocked<ModelRepositoryInterface>;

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
    useCase = new GetModelUseCase(modelRepo);
  });

  it('should return model when found', async () => {
    const model = new Model(
      'uuid-1',
      'Civic',
      null,
      'user',
      new Date(),
      new Date(),
    );
    modelRepo.findById.mockResolvedValue(model);

    const result = await useCase.execute({ id: 'uuid-1' });

    expect(result.isOk()).toBe(true);
    expect(result.getValue().name).toBe('Civic');
  });

  it('should return ModelNotFoundError when not found', async () => {
    modelRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'uuid-inexistente' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(ModelNotFoundError);
  });
});
