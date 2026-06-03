import { CreateVehicleUseCase } from '@src/modules/vehicles/application/use-cases/create-vehicle.use-case';
import { UpdateVehicleUseCase } from '@src/modules/vehicles/application/use-cases/update-vehicle.use-case';
import { DeleteVehicleUseCase } from '@src/modules/vehicles/application/use-cases/delete-vehicle.use-case';
import { GetVehicleUseCase } from '@src/modules/vehicles/application/use-cases/get-vehicle.use-case';
import { ListVehiclesUseCase } from '@src/modules/vehicles/application/use-cases/list-vehicles.use-case';
import { InMemoryVehicleRepository } from '../repositories/in-memory-vehicle.repository';
import { InMemoryModelRepository } from '../repositories/in-memory-model.repository';
import { InMemoryCacheService } from '../repositories/in-memory-cache.service';
import { DuplicateChassisError } from '@src/modules/vehicles/domain/errors/duplicate-chassis.error';
import { DuplicateRenavamError } from '@src/modules/vehicles/domain/errors/duplicate-renavam.error';

describe('Integration: Vehicles CRUD flow', () => {
  let vehicleRepo: InMemoryVehicleRepository;
  let modelRepo: InMemoryModelRepository;
  let cache: InMemoryCacheService;
  const eventPublisher = { publish: jest.fn() };
  let createUseCase: CreateVehicleUseCase;
  let updateUseCase: UpdateVehicleUseCase;
  let deleteUseCase: DeleteVehicleUseCase;
  let getUseCase: GetVehicleUseCase;
  let listUseCase: ListVehiclesUseCase;

  beforeEach(async () => {
    vehicleRepo = new InMemoryVehicleRepository();
    modelRepo = new InMemoryModelRepository();
    cache = new InMemoryCacheService();
    createUseCase = new CreateVehicleUseCase(
      vehicleRepo,
      modelRepo,
      cache,
      eventPublisher,
    );
    updateUseCase = new UpdateVehicleUseCase(
      vehicleRepo,
      modelRepo,
      cache,
      eventPublisher,
    );
    deleteUseCase = new DeleteVehicleUseCase(
      vehicleRepo,
      cache,
      eventPublisher,
    );
    getUseCase = new GetVehicleUseCase(vehicleRepo, cache);
    listUseCase = new ListVehiclesUseCase(vehicleRepo, cache);

    await modelRepo.save({
      id: 'model-1',
      name: 'Civic',
      brandId: null,
      createdBy: 'user-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any);
  });

  it('should complete full vehicle CRUD lifecycle', async () => {
    const created = await createUseCase.execute({
      licensePlate: 'ABC1D23',
      chassis: '9BWZZZ377VT004251',
      renavam: '12345678901',
      year: 2024,
      modelId: 'model-1',
      createdBy: 'user-1',
    });
    expect(created.isOk()).toBe(true);
    const vehicleId = created.getValue().id;

    const found = await getUseCase.execute({ id: vehicleId });
    expect(found.isOk()).toBe(true);
    expect(found.getValue().licensePlate).toBe('ABC1D23');

    const updated = await updateUseCase.execute({
      id: vehicleId,
      licensePlate: 'XYZ9A87',
    });
    expect(updated.isOk()).toBe(true);
    expect(updated.getValue().licensePlate.value).toBe('XYZ9A87');

    const listed = await listUseCase.execute();
    expect(listed.isOk()).toBe(true);
    expect(listed.getValue()).toHaveLength(1);

    const deleted = await deleteUseCase.execute({ id: vehicleId });
    expect(deleted.isOk()).toBe(true);

    const afterDelete = await vehicleRepo.findById(vehicleId);
    expect(afterDelete).toBeNull();
  });

  it('should reject duplicate chassis on create', async () => {
    await createUseCase.execute({
      licensePlate: 'ABC1D23',
      chassis: '9BWZZZ377VT004251',
      renavam: '12345678901',
      year: 2024,
      modelId: 'model-1',
      createdBy: 'user-1',
    });

    const duplicate = await createUseCase.execute({
      licensePlate: 'XYZ9A87',
      chassis: '9BWZZZ377VT004251',
      renavam: '98765432101',
      year: 2024,
      modelId: 'model-1',
      createdBy: 'user-1',
    });

    expect(duplicate.isError()).toBe(true);
    expect(duplicate.getError()).toBeInstanceOf(DuplicateChassisError);
  });

  it('should reject duplicate renavam on create', async () => {
    await createUseCase.execute({
      licensePlate: 'ABC1D23',
      chassis: '9BWZZZ377VT004251',
      renavam: '12345678901',
      year: 2024,
      modelId: 'model-1',
      createdBy: 'user-1',
    });

    const duplicate = await createUseCase.execute({
      licensePlate: 'XYZ9A87',
      chassis: '5YJSA1DG9DFP14705',
      renavam: '12345678901',
      year: 2024,
      modelId: 'model-1',
      createdBy: 'user-1',
    });

    expect(duplicate.isError()).toBe(true);
    expect(duplicate.getError()).toBeInstanceOf(DuplicateRenavamError);
  });
});
