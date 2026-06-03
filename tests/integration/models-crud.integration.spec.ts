import { CreateModelUseCase } from '@src/modules/models/application/use-cases/create-model.use-case';
import { ListModelsUseCase } from '@src/modules/models/application/use-cases/list-models.use-case';
import { GetModelUseCase } from '@src/modules/models/application/use-cases/get-model.use-case';
import { UpdateModelUseCase } from '@src/modules/models/application/use-cases/update-model.use-case';
import { DeleteModelUseCase } from '@src/modules/models/application/use-cases/delete-model.use-case';
import { InMemoryModelRepository } from '../repositories/in-memory-model.repository';
import { InMemoryBrandRepository } from '../repositories/in-memory-brand.repository';
import { DuplicateModelNameError } from '@src/modules/models/domain/errors/duplicate-model-name.error';
import { ModelNotFoundError } from '@src/modules/models/domain/errors/model-not-found.error';

describe('Integration: Models CRUD flow', () => {
  let modelRepo: InMemoryModelRepository;
  let brandRepo: InMemoryBrandRepository;
  let createUseCase: CreateModelUseCase;
  let listUseCase: ListModelsUseCase;
  let getUseCase: GetModelUseCase;
  let updateUseCase: UpdateModelUseCase;
  let deleteUseCase: DeleteModelUseCase;

  beforeEach(() => {
    modelRepo = new InMemoryModelRepository();
    brandRepo = new InMemoryBrandRepository();
    createUseCase = new CreateModelUseCase(modelRepo, brandRepo);
    listUseCase = new ListModelsUseCase(modelRepo);
    getUseCase = new GetModelUseCase(modelRepo);
    updateUseCase = new UpdateModelUseCase(modelRepo, brandRepo);
    deleteUseCase = new DeleteModelUseCase(modelRepo);
  });

  it('should complete full CRUD lifecycle', async () => {
    const created = await createUseCase.execute({
      name: 'Civic',
      createdBy: 'user-1',
    });
    expect(created.isOk()).toBe(true);
    const modelId = created.getValue().id;

    const found = await getUseCase.execute({ id: modelId });
    expect(found.isOk()).toBe(true);
    expect(found.getValue().name).toBe('Civic');

    const updated = await updateUseCase.execute({
      id: modelId,
      name: 'Civic EX',
    });
    expect(updated.isOk()).toBe(true);
    expect(updated.getValue().name).toBe('Civic EX');

    const listed = await listUseCase.execute();
    expect(listed.isOk()).toBe(true);
    expect(listed.getValue()).toHaveLength(1);

    const deleted = await deleteUseCase.execute({ id: modelId });
    expect(deleted.isOk()).toBe(true);

    const afterDelete = await getUseCase.execute({ id: modelId });
    expect(afterDelete.isError()).toBe(true);
    expect(afterDelete.getError()).toBeInstanceOf(ModelNotFoundError);
  });

  it('should reject duplicate model name', async () => {
    await createUseCase.execute({ name: 'Civic', createdBy: 'user-1' });

    const duplicate = await createUseCase.execute({
      name: 'Civic',
      createdBy: 'user-1',
    });

    expect(duplicate.isError()).toBe(true);
    expect(duplicate.getError()).toBeInstanceOf(DuplicateModelNameError);
  });
});
