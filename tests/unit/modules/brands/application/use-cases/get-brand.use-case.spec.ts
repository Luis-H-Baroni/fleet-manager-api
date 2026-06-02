import { GetBrandUseCase } from '@src/modules/brands/application/use-cases/get-brand.use-case';
import { BrandRepositoryInterface } from '@src/modules/brands/domain/interfaces/brand-repository.interface';
import { Brand } from '@src/modules/brands/domain/entities/brand';
import { BrandNotFoundError } from '@src/modules/brands/domain/errors/brand-not-found.error';

describe('GetBrandUseCase', () => {
  let useCase: GetBrandUseCase;
  let brandRepo: jest.Mocked<BrandRepositoryInterface>;

  beforeEach(() => {
    brandRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByName: jest.fn(),
      delete: jest.fn(),
    };
    useCase = new GetBrandUseCase(brandRepo);
  });

  it('should return brand when found', async () => {
    const brand = new Brand('uuid-1', 'Honda', 'user', new Date(), new Date());
    brandRepo.findById.mockResolvedValue(brand);

    const result = await useCase.execute({ id: 'uuid-1' });

    expect(result.isOk()).toBe(true);
    expect(result.getValue().name).toBe('Honda');
  });

  it('should return BrandNotFoundError when not found', async () => {
    brandRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'uuid-inexistente' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(BrandNotFoundError);
  });
});
