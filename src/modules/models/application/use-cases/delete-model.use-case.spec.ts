import { DeleteModelUseCase } from './delete-model.use-case';
import { ModelRepositoryInterface } from '../../domain/repositories/model-repository.interface';
import { Model } from '../../domain/entities/model';
import { ModelNotFoundError } from '../../../../common/errors/model-not-found.error';
import { ModelHasVehiclesError } from '../../../../common/errors/model-has-vehicles.error';

describe('DeleteModelUseCase', () => {
  let useCase: DeleteModelUseCase;
  let modelRepo: jest.Mocked<ModelRepositoryInterface>;

  const existingModel = new Model('uuid-1', 'Civic', null, 'user', new Date(), new Date());

  beforeEach(() => {
    modelRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByName: jest.fn(),
      delete: jest.fn(),
      hasVehiclesByModelId: jest.fn(),
    };
    useCase = new DeleteModelUseCase(modelRepo);
  });

  it('should delete model without vehicles', async () => {
    modelRepo.findById.mockResolvedValue(existingModel);
    modelRepo.hasVehiclesByModelId.mockResolvedValue(false);

    const result = await useCase.execute({ id: 'uuid-1' });

    expect(result.isOk()).toBe(true);
    expect(modelRepo.delete).toHaveBeenCalledWith('uuid-1');
  });

  it('should return ModelNotFoundError when model does not exist', async () => {
    modelRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'uuid-x' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(ModelNotFoundError);
  });

  it('should return ModelHasVehiclesError when model has vehicles', async () => {
    modelRepo.findById.mockResolvedValue(existingModel);
    modelRepo.hasVehiclesByModelId.mockResolvedValue(true);

    const result = await useCase.execute({ id: 'uuid-1' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(ModelHasVehiclesError);
    expect(modelRepo.delete).not.toHaveBeenCalled();
  });
});
