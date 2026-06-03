import { UpdateVehicleUseCase } from '@src/modules/vehicles/application/use-cases/update-vehicle.use-case';
import { VehicleRepositoryInterface } from '@src/modules/vehicles/domain/interfaces/vehicle-repository.interface';
import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { CacheServiceInterface } from '@src/shared/application/interfaces/cache-service.interface';
import { EventPublisherInterface } from '@src/shared/application/interfaces/event-publisher.interface';
import { VehicleNotFoundError } from '@src/modules/vehicles/domain/errors/vehicle-not-found.error';
import { DuplicateLicensePlateError } from '@src/modules/vehicles/domain/errors/duplicate-license-plate.error';
import { DuplicateChassisError } from '@src/modules/vehicles/domain/errors/duplicate-chassis.error';
import { DuplicateRenavamError } from '@src/modules/vehicles/domain/errors/duplicate-renavam.error';
import { ModelNotFoundError } from '@src/modules/models/domain/errors/model-not-found.error';
import { Vehicle } from '@src/modules/vehicles/domain/entities/vehicle';
import { LicensePlate } from '@src/modules/vehicles/domain/value-objects/license-plate.vo';

describe('UpdateVehicleUseCase', () => {
  let useCase: UpdateVehicleUseCase;
  let vehicleRepo: jest.Mocked<VehicleRepositoryInterface>;
  let modelRepo: jest.Mocked<ModelRepositoryInterface>;
  let cache: jest.Mocked<CacheServiceInterface>;

  const plateResult = LicensePlate.create('ABC1D23');
  const existingVehicle = new Vehicle(
    'uuid-1',
    plateResult.getValue(),
    'chassis1',
    '11111111111',
    2024,
    'model-1',
    'user',
    new Date('2024-01-01'),
    new Date('2024-01-01'),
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
    modelRepo = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByName: jest.fn(),
      delete: jest.fn(),
      hasVehiclesByModelId: jest.fn(),
      findByBrandId: jest.fn(),
      existsByBrandId: jest.fn(),
    };
    cache = { get: jest.fn(), set: jest.fn(), del: jest.fn() };
    const eventPublisher: jest.Mocked<EventPublisherInterface> = {
      publish: jest.fn(),
    };
    useCase = new UpdateVehicleUseCase(
      vehicleRepo,
      modelRepo,
      cache,
      eventPublisher,
    );
  });

  it('should update vehicle and invalidate cache', async () => {
    vehicleRepo.findById.mockResolvedValue(existingVehicle);
    vehicleRepo.existsByLicensePlate.mockResolvedValue(false);
    vehicleRepo.save.mockImplementation(async (v) => v);

    const result = await useCase.execute({
      id: 'uuid-1',
      licensePlate: 'XYZ9A87',
    });

    expect(result.isOk()).toBe(true);
    expect(cache.del).toHaveBeenCalledWith('vehicles:list');
    expect(cache.del).toHaveBeenCalledWith('vehicles:detail:uuid-1');
  });

  it('should return VehicleNotFoundError when vehicle does not exist', async () => {
    vehicleRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'uuid-x' });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(VehicleNotFoundError);
  });

  it('should return DuplicateLicensePlateError when new plate exists', async () => {
    vehicleRepo.findById.mockResolvedValue(existingVehicle);
    vehicleRepo.existsByLicensePlate.mockResolvedValue(true);

    const result = await useCase.execute({
      id: 'uuid-1',
      licensePlate: 'XYZ9A87',
    });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateLicensePlateError);
  });

  it('should allow updating with same license plate', async () => {
    vehicleRepo.findById.mockResolvedValue(existingVehicle);
    vehicleRepo.existsByLicensePlate.mockResolvedValue(false);
    vehicleRepo.save.mockImplementation(async (v) => v);

    const result = await useCase.execute({
      id: 'uuid-1',
      licensePlate: 'ABC1D23',
    });

    expect(result.isOk()).toBe(true);
  });

  it('should return DuplicateChassisError when new chassis exists', async () => {
    vehicleRepo.findById.mockResolvedValue(existingVehicle);
    vehicleRepo.existsByChassis.mockResolvedValue(true);

    const result = await useCase.execute({
      id: 'uuid-1',
      chassis: 'different-chassis',
    });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateChassisError);
  });

  it('should return DuplicateRenavamError when new renavam exists', async () => {
    vehicleRepo.findById.mockResolvedValue(existingVehicle);
    vehicleRepo.existsByRenavam.mockResolvedValue(true);

    const result = await useCase.execute({
      id: 'uuid-1',
      renavam: '99999999999',
    });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateRenavamError);
  });

  it('should return error for invalid renavam format on update', async () => {
    vehicleRepo.findById.mockResolvedValue(existingVehicle);

    const result = await useCase.execute({
      id: 'uuid-1',
      renavam: 'INVALID',
    });

    expect(result.isError()).toBe(true);
  });

  it('should return ModelNotFoundError when updating to nonexistent modelId', async () => {
    vehicleRepo.findById.mockResolvedValue(existingVehicle);
    modelRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute({
      id: 'uuid-1',
      modelId: 'nonexistent-model',
    });

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(ModelNotFoundError);
  });
});
