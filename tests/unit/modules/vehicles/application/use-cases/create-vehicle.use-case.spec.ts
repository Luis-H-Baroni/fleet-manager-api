import { CreateVehicleUseCase } from '@src/modules/vehicles/application/use-cases/create-vehicle.use-case';
import { VehicleRepositoryInterface } from '@src/modules/vehicles/domain/interfaces/vehicle-repository.interface';
import { CacheServiceInterface } from '@src/shared/application/interfaces/cache-service.interface';
import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { EventPublisherInterface } from '@src/shared/application/interfaces/event-publisher.interface';
import { DuplicateLicensePlateError } from '@src/modules/vehicles/domain/errors/duplicate-license-plate.error';
import { DuplicateChassisError } from '@src/modules/vehicles/domain/errors/duplicate-chassis.error';
import { DuplicateRenavamError } from '@src/modules/vehicles/domain/errors/duplicate-renavam.error';
import { ModelNotFoundError } from '@src/modules/models/domain/errors/model-not-found.error';
import { Vehicle } from '@src/modules/vehicles/domain/entities/vehicle';

describe('CreateVehicleUseCase', () => {
  let useCase: CreateVehicleUseCase;
  let vehicleRepo: jest.Mocked<VehicleRepositoryInterface>;
  let modelRepo: jest.Mocked<ModelRepositoryInterface>;
  let cache: jest.Mocked<CacheServiceInterface>;

  const input = {
    licensePlate: 'ABC1D23',
    chassis: '9BWZZZ377VT004251',
    renavam: '12345678901',
    year: 2024,
    modelId: 'model-uuid',
    createdBy: 'user-id',
  };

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
    useCase = new CreateVehicleUseCase(
      vehicleRepo,
      modelRepo,
      cache,
      eventPublisher,
    );
  });

  it('should create vehicle and invalidate cache', async () => {
    modelRepo.findById.mockResolvedValue({} as any);
    vehicleRepo.existsByLicensePlate.mockResolvedValue(false);
    vehicleRepo.existsByChassis.mockResolvedValue(false);
    vehicleRepo.existsByRenavam.mockResolvedValue(false);
    vehicleRepo.save.mockImplementation(async (v) => v);

    const result = await useCase.execute(input);

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toBeInstanceOf(Vehicle);
    expect(result.getValue().licensePlate.value).toBe('ABC1D23');
    expect(vehicleRepo.save).toHaveBeenCalledTimes(1);
    expect(cache.del).toHaveBeenCalledWith('vehicles:list');
  });

  it('should return DuplicateLicensePlateError when plate exists', async () => {
    modelRepo.findById.mockResolvedValue({} as any);
    vehicleRepo.existsByLicensePlate.mockResolvedValue(true);

    const result = await useCase.execute(input);

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateLicensePlateError);
  });

  it('should return DuplicateChassisError when chassis exists', async () => {
    modelRepo.findById.mockResolvedValue({} as any);
    vehicleRepo.existsByLicensePlate.mockResolvedValue(false);
    vehicleRepo.existsByChassis.mockResolvedValue(true);

    const result = await useCase.execute(input);

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateChassisError);
  });

  it('should return DuplicateRenavamError when renavam exists', async () => {
    modelRepo.findById.mockResolvedValue({} as any);
    vehicleRepo.existsByLicensePlate.mockResolvedValue(false);
    vehicleRepo.existsByChassis.mockResolvedValue(false);
    vehicleRepo.existsByRenavam.mockResolvedValue(true);

    const result = await useCase.execute(input);

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(DuplicateRenavamError);
  });

  it('should return ModelNotFoundError when model does not exist', async () => {
    modelRepo.findById.mockResolvedValue(null);

    const result = await useCase.execute(input);

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(ModelNotFoundError);
  });

  it('should return error for invalid license plate format', async () => {
    modelRepo.findById.mockResolvedValue({} as any);

    const result = await useCase.execute({ ...input, licensePlate: 'INVALID' });

    expect(result.isError()).toBe(true);
  });

  it('should return error for invalid year', async () => {
    modelRepo.findById.mockResolvedValue({} as any);

    const result = await useCase.execute({ ...input, year: 1800 });

    expect(result.isError()).toBe(true);
  });

  it('should return error for invalid renavam format', async () => {
    modelRepo.findById.mockResolvedValue({} as any);

    const result = await useCase.execute({ ...input, renavam: 'INVALID' });

    expect(result.isError()).toBe(true);
  });
});
