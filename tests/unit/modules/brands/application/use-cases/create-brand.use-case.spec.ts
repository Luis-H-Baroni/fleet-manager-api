import { CreateBrandUseCase } from '../../../../../../src/modules/brands/application/use-cases/create-brand.use-case';
import { BrandRepositoryInterface } from '../../../../../../src/modules/brands/domain/interfaces/brand-repository.interface';
import { DuplicateBrandNameError } from '../../../../../../src/modules/brands/domain/errors/duplicate-brand-name.error';
import { Brand } from '../../../../../../src/modules/brands/domain/entities/brand';

describe('CreateBrandUseCase', () => {
  let useCase: CreateBrandUseCase;
  let brandRepo: jest.Mocked<BrandRepositoryInterface>;

  beforeEach(() => {
    brandRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByName: jest.fn(),
      delete: jest.fn(),
    };

    useCase = new CreateBrandUseCase(brandRepo);
  });

  it('should create a brand successfully', async () => {
    brandRepo.findByName.mockResolvedValue(null);
    brandRepo.save.mockImplementation(async (brand: Brand) => brand);

    const result = await useCase.execute({
      name: 'Honda',
      createdBy: 'user-1',
    });

    expect(result.isOk()).toBe(true);
    expect(result.getValue().name).toBe('Honda');
    expect(brandRepo.save).toHaveBeenCalledTimes(1);
  });

  it('should fail when brand name already exists', async () => {
    const existing = new Brand('id', 'Honda', 'user-1', new Date(), new Date());
    brandRepo.findByName.mockResolvedValue(existing);

    const result = await useCase.execute({
      name: 'Honda',
      createdBy: 'user-1',
    });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateBrandNameError);
  });
});
