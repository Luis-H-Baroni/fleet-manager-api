import { ListVehiclesUseCase } from '@src/modules/vehicles/application/use-cases/list-vehicles.use-case';
import { VehicleRepositoryInterface } from '@src/modules/vehicles/domain/interfaces/vehicle-repository.interface';
import { CacheServiceInterface } from '@src/shared/application/interfaces/cache-service.interface';
import { Vehicle } from '@src/modules/vehicles/domain/entities/vehicle';

describe('ListVehiclesUseCase', () => {
  let useCase: ListVehiclesUseCase;
  let vehicleRepo: jest.Mocked<VehicleRepositoryInterface>;
  let cache: jest.Mocked<CacheServiceInterface>;

  const vehicles = [
    new Vehicle(
      'uuid-1',
      {} as any,
      'chassis1',
      '11111111111',
      2024,
      'model-1',
      'user',
      new Date(),
      new Date(),
    ),
  ];

  beforeEach(() => {
    vehicleRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      delete: jest.fn(),
      existsByLicensePlate: jest.fn(),
      existsByChassis: jest.fn(),
      existsByRenavam: jest.fn(),
    };
    cache = { get: jest.fn(), set: jest.fn(), del: jest.fn() };
    useCase = new ListVehiclesUseCase(vehicleRepo, cache);
  });

  it('should return cached vehicles on cache hit', async () => {
    cache.get.mockResolvedValue(vehicles);

    const result = await useCase.execute();

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toEqual(vehicles);
    expect(vehicleRepo.findAll).not.toHaveBeenCalled();
    expect(cache.set).not.toHaveBeenCalled();
  });

  it('should fetch from database and cache on cache miss', async () => {
    cache.get.mockResolvedValue(null);
    vehicleRepo.findAll.mockResolvedValue(vehicles);

    const result = await useCase.execute();

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toEqual(vehicles);
    expect(vehicleRepo.findAll).toHaveBeenCalledTimes(1);
    expect(cache.set).toHaveBeenCalledWith(
      'vehicles:list',
      expect.arrayContaining([
        expect.objectContaining({ id: 'uuid-1', chassis: 'chassis1' }),
      ]),
    );
  });

  it('should return empty list when no vehicles exist', async () => {
    cache.get.mockResolvedValue(null);
    vehicleRepo.findAll.mockResolvedValue([]);

    const result = await useCase.execute();

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toHaveLength(0);
  });
});
