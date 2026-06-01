import { GetModelUseCase } from './get-model.use-case';
import { ModelRepositoryInterface } from '../../domain/repositories/model-repository.interface';
import { Model } from '../../domain/entities/model';
import { ModelNotFoundError } from '../../../../common/errors/model-not-found.error';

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
    };
    useCase = new GetModelUseCase(modelRepo);
  });

  it('should return model when found', async () => {
    const model = new Model('uuid-1', 'Civic', null, 'user', new Date(), new Date());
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
