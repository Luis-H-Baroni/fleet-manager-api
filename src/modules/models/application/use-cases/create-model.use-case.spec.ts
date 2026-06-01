import { CreateModelUseCase } from './create-model.use-case';
import { ModelRepositoryInterface } from '../../domain/repositories/model-repository.interface';
import { DuplicateModelNameError } from '../../../../common/errors/duplicate-model-name.error';
import { Model } from '../../domain/entities/model';

jest.mock('uuid', () => ({ v4: () => 'uuid-1' }));

describe('CreateModelUseCase', () => {
  let useCase: CreateModelUseCase;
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
    useCase = new CreateModelUseCase(modelRepo);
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
