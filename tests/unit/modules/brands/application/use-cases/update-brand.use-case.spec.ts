import { UpdateBrandUseCase } from '@src/modules/brands/application/use-cases/update-brand.use-case';
import { BrandRepositoryInterface } from '@src/modules/brands/domain/interfaces/brand-repository.interface';
import { Brand } from '@src/modules/brands/domain/entities/brand';
import { BrandNotFoundError } from '@src/modules/brands/domain/errors/brand-not-found.error';
import { DuplicateBrandNameError } from '@src/modules/brands/domain/errors/duplicate-brand-name.error';

describe('UpdateBrandUseCase', () => {
  let useCase: UpdateBrandUseCase;
  let brandRepo: jest.Mocked<BrandRepositoryInterface>;

  const existingBrand = new Brand(
    'uuid-1',
    'Honda',
    'user',
    new Date(),
    new Date(),
  );

  beforeEach(() => {
    brandRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByName: jest.fn(),
      delete: jest.fn(),
    };
    useCase = new UpdateBrandUseCase(brandRepo);
  });

  it('should update brand name successfully', async () => {
    brandRepo.findById.mockResolvedValue(existingBrand);
    brandRepo.findByName.mockResolvedValue(null);
    const updated = new Brand(
      'uuid-1',
      'Toyota',
      'user',
      existingBrand.createdAt,
      new Date(),
    );
    brandRepo.save.mockResolvedValue(updated);

    const result = await useCase.execute({ id: 'uuid-1', name: 'Toyota' });

    expect(result.isOk()).toBe(true);
    expect(result.getValue().name).toBe('Toyota');
  });

  it('should return BrandNotFoundError when brand does not exist', async () => {
    brandRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'uuid-x', name: 'New' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(BrandNotFoundError);
  });

  it('should return DuplicateBrandNameError when new name already exists', async () => {
    brandRepo.findById.mockResolvedValue(existingBrand);
    brandRepo.findByName.mockResolvedValue(
      new Brand('uuid-2', 'Toyota', 'user', new Date(), new Date()),
    );

    const result = await useCase.execute({ id: 'uuid-1', name: 'Toyota' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateBrandNameError);
  });

  it('should allow updating to the same name', async () => {
    brandRepo.findById.mockResolvedValue(existingBrand);
    brandRepo.findByName.mockResolvedValue(existingBrand);
    brandRepo.save.mockResolvedValue(existingBrand);

    const result = await useCase.execute({ id: 'uuid-1', name: 'Honda' });

    expect(result.isOk()).toBe(true);
  });
});
