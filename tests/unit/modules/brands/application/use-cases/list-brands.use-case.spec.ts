import { ListBrandsUseCase } from '@src/modules/brands/application/use-cases/list-brands.use-case';
import { BrandRepositoryInterface } from '@src/modules/brands/domain/interfaces/brand-repository.interface';
import { Brand } from '@src/modules/brands/domain/entities/brand';

describe('ListBrandsUseCase', () => {
  let useCase: ListBrandsUseCase;
  let brandRepo: jest.Mocked<BrandRepositoryInterface>;

  beforeEach(() => {
    brandRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByName: jest.fn(),
      delete: jest.fn(),
    };
    useCase = new ListBrandsUseCase(brandRepo);
  });

  it('should return all brands', async () => {
    const brands = [
      new Brand('1', 'Honda', 'user', new Date(), new Date()),
      new Brand('2', 'Toyota', 'user', new Date(), new Date()),
    ];
    brandRepo.findAll.mockResolvedValue(brands);

    const result = await useCase.execute();

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toHaveLength(2);
  });

  it('should return empty list when no brands exist', async () => {
    brandRepo.findAll.mockResolvedValue([]);

    const result = await useCase.execute();

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toHaveLength(0);
  });
});
