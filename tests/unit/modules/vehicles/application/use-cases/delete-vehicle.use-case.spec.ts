import { DeleteVehicleUseCase } from '@src/modules/vehicles/application/use-cases/delete-vehicle.use-case';
import { VehicleRepositoryInterface } from '@src/modules/vehicles/domain/interfaces/vehicle-repository.interface';
import { CacheServiceInterface } from '@src/shared/application/interfaces/cache-service.interface';
import { EventPublisherInterface } from '@src/shared/application/interfaces/event-publisher.interface';
import { VehicleNotFoundError } from '@src/modules/vehicles/domain/errors/vehicle-not-found.error';
import { Vehicle } from '@src/modules/vehicles/domain/entities/vehicle';

describe('DeleteVehicleUseCase', () => {
  let useCase: DeleteVehicleUseCase;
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
    const eventPublisher: jest.Mocked<EventPublisherInterface> = {
      publish: jest.fn(),
    };
    useCase = new DeleteVehicleUseCase(vehicleRepo, cache, eventPublisher);
  });

  it('should delete vehicle and invalidate cache', async () => {
    vehicleRepo.findById.mockResolvedValue(vehicle);

    const result = await useCase.execute({ id: 'uuid-1' });

    expect(result.isOk()).toBe(true);
    expect(vehicleRepo.delete).toHaveBeenCalledWith('uuid-1');
    expect(cache.del).toHaveBeenCalledWith('vehicles:list');
    expect(cache.del).toHaveBeenCalledWith('vehicles:detail:uuid-1');
  });

  it('should return VehicleNotFoundError when vehicle does not exist', async () => {
    vehicleRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'uuid-x' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(VehicleNotFoundError);
    expect(vehicleRepo.delete).not.toHaveBeenCalled();
  });
});
