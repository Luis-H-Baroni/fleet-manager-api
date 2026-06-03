import { CreateBrandUseCase } from '@src/modules/brands/application/use-cases/create-brand.use-case';
import { ListBrandsUseCase } from '@src/modules/brands/application/use-cases/list-brands.use-case';
import { GetBrandUseCase } from '@src/modules/brands/application/use-cases/get-brand.use-case';
import { UpdateBrandUseCase } from '@src/modules/brands/application/use-cases/update-brand.use-case';
import { DeleteBrandUseCase } from '@src/modules/brands/application/use-cases/delete-brand.use-case';
import { InMemoryBrandRepository } from '../repositories/in-memory-brand.repository';
import { InMemoryModelRepository } from '../repositories/in-memory-model.repository';
import { DuplicateBrandNameError } from '@src/modules/brands/domain/errors/duplicate-brand-name.error';
import { BrandNotFoundError } from '@src/modules/brands/domain/errors/brand-not-found.error';
import { BrandHasModelsError } from '@src/modules/brands/domain/errors/brand-has-models.error';
import { Model } from '@src/modules/models/domain/entities/model';

describe('Integration: Brands CRUD flow', () => {
  let brandRepo: InMemoryBrandRepository;
  let modelRepo: InMemoryModelRepository;
  let createUseCase: CreateBrandUseCase;
  let listUseCase: ListBrandsUseCase;
  let getUseCase: GetBrandUseCase;
  let updateUseCase: UpdateBrandUseCase;
  let deleteUseCase: DeleteBrandUseCase;

  beforeEach(() => {
    brandRepo = new InMemoryBrandRepository();
    modelRepo = new InMemoryModelRepository();
    createUseCase = new CreateBrandUseCase(brandRepo);
    listUseCase = new ListBrandsUseCase(brandRepo);
    getUseCase = new GetBrandUseCase(brandRepo);
    updateUseCase = new UpdateBrandUseCase(brandRepo);
    deleteUseCase = new DeleteBrandUseCase(brandRepo, modelRepo);
  });

  it('should complete full CRUD lifecycle', async () => {
    const created = await createUseCase.execute({
      name: 'Honda',
      createdBy: 'user-1',
    });
    expect(created.isOk()).toBe(true);
    const brandId = created.getValue().id;

    const found = await getUseCase.execute({ id: brandId });
    expect(found.isOk()).toBe(true);
    expect(found.getValue().name).toBe('Honda');

    const updated = await updateUseCase.execute({
      id: brandId,
      name: 'Toyota',
    });
    expect(updated.isOk()).toBe(true);
    expect(updated.getValue().name).toBe('Toyota');

    const listed = await listUseCase.execute();
    expect(listed.isOk()).toBe(true);
    expect(listed.getValue()).toHaveLength(1);

    const deleted = await deleteUseCase.execute({ id: brandId });
    expect(deleted.isOk()).toBe(true);

    const afterDelete = await getUseCase.execute({ id: brandId });
    expect(afterDelete.isError()).toBe(true);
    expect(afterDelete.getError()).toBeInstanceOf(BrandNotFoundError);
  });

  it('should reject duplicate brand name on create', async () => {
    await createUseCase.execute({ name: 'Honda', createdBy: 'user-1' });

    const duplicate = await createUseCase.execute({
      name: 'Honda',
      createdBy: 'user-1',
    });

    expect(duplicate.isError()).toBe(true);
    expect(duplicate.getError()).toBeInstanceOf(DuplicateBrandNameError);
  });

  it('should reject delete when brand has associated models', async () => {
    const created = await createUseCase.execute({
      name: 'Honda',
      createdBy: 'user-1',
    });
    const brandId = created.getValue().id;

    const model = new Model(
      'model-1',
      'Civic',
      brandId,
      'user-1',
      new Date(),
      new Date(),
    );
    await modelRepo.save(model);

    const result = await deleteUseCase.execute({ id: brandId });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(BrandHasModelsError);
  });
});
