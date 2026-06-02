import { ListModelsUseCase } from '@src/modules/models/application/use-cases/list-models.use-case';
import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { Model } from '@src/modules/models/domain/entities/model';

describe('ListModelsUseCase', () => {
  let useCase: ListModelsUseCase;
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
    useCase = new ListModelsUseCase(modelRepo);
  });

  it('should return all models', async () => {
    const models = [
      new Model('1', 'Civic', null, 'user', new Date(), new Date()),
      new Model('2', 'Corolla', null, 'user', new Date(), new Date()),
    ];
    modelRepo.findAll.mockResolvedValue(models);

    const result = await useCase.execute();

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toHaveLength(2);
  });

  it('should return empty list when no models exist', async () => {
    modelRepo.findAll.mockResolvedValue([]);

    const result = await useCase.execute();

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toHaveLength(0);
  });
});
