import { GetVehicleUseCase } from '@src/modules/vehicles/application/use-cases/get-vehicle.use-case';
import { VehicleRepositoryInterface } from '@src/modules/vehicles/domain/interfaces/vehicle-repository.interface';
import { CacheServiceInterface } from '@src/shared/application/interfaces/cache-service.interface';
import { VehicleNotFoundError } from '@src/modules/vehicles/domain/errors/vehicle-not-found.error';
import { Vehicle } from '@src/modules/vehicles/domain/entities/vehicle';

describe('GetVehicleUseCase', () => {
  let useCase: GetVehicleUseCase;
  let vehicleRepo: jest.Mocked<VehicleRepositoryInterface>;
  let cache: jest.Mocked<CacheServiceInterface>;

  const vehicle = new Vehicle(
    'uuid-1',
    {} as any,
    'chassis1',
    '11111111111',
    2024,
    'model-1',
    'user',
    new Date(),
    new Date(),
  );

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
    useCase = new GetVehicleUseCase(vehicleRepo, cache);
  });

  it('should return cached vehicle on cache hit', async () => {
    cache.get.mockResolvedValue(vehicle);

    const result = await useCase.execute({ id: 'uuid-1' });

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toEqual(vehicle);
    expect(vehicleRepo.findById).not.toHaveBeenCalled();
  });

  it('should fetch from database and cache on cache miss', async () => {
    cache.get.mockResolvedValue(null);
    vehicleRepo.findById.mockResolvedValue(vehicle);

    const result = await useCase.execute({ id: 'uuid-1' });

    expect(result.isOk()).toBe(true);
    expect(vehicleRepo.findById).toHaveBeenCalledWith('uuid-1');
    expect(cache.set).toHaveBeenCalledWith(
      'vehicles:detail:uuid-1',
      expect.objectContaining({ id: 'uuid-1', chassis: 'chassis1' }),
    );
  });

  it('should return VehicleNotFoundError when vehicle not found', async () => {
    cache.get.mockResolvedValue(null);
    vehicleRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'uuid-x' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(VehicleNotFoundError);
  });
});
