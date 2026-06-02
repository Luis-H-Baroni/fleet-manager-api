import { CreateVehicleUseCase } from '@src/modules/vehicles/application/use-cases/create-vehicle.use-case';
import { InMemoryVehicleRepository } from '../repositories/in-memory-vehicle.repository';
import { InMemoryModelRepository } from '../repositories/in-memory-model.repository';
import { InMemoryCacheService } from '../repositories/in-memory-cache.service';
import { EventPublisherInterface } from '@src/shared/application/interfaces/event-publisher.interface';
import { ModelFactory } from '../factories/model.factory';
import { DuplicateLicensePlateError } from '@src/modules/vehicles/domain/errors/duplicate-license-plate.error';

describe('Integration: Create Vehicle flow', () => {
  let useCase: CreateVehicleUseCase;
  let vehicleRepo: InMemoryVehicleRepository;
  let modelRepo: InMemoryModelRepository;
  let cache: InMemoryCacheService;

  beforeEach(() => {
    vehicleRepo = new InMemoryVehicleRepository();
    modelRepo = new InMemoryModelRepository();
    cache = new InMemoryCacheService();
    const eventPublisher: EventPublisherInterface = { publish: jest.fn() };
    useCase = new CreateVehicleUseCase(
      vehicleRepo,
      modelRepo,
      cache,
      eventPublisher,
    );
  });

  it('should create vehicle - find it by id - verify exists', async () => {
    const model = ModelFactory.build({ id: 'model-1' });
    await modelRepo.save(model);

    const created = await useCase.execute({
      licensePlate: 'ABC1D23',
      chassis: '9BWZZZ377VT004251',
      renavam: '12345678901',
      year: 2024,
      modelId: 'model-1',
      createdBy: 'user-1',
    });

    expect(created.isOk()).toBe(true);
    const vehicle = created.getValue();
    expect(vehicle.licensePlate.value).toBe('ABC1D23');

    const found = await vehicleRepo.findById(vehicle.id);
    expect(found).not.toBeNull();
    expect(found!.licensePlate.value).toBe('ABC1D23');
  });

  it('should create vehicle - create another with same plate - get duplicate error', async () => {
    const model = ModelFactory.build();
    await modelRepo.save(model);

    await useCase.execute({
      licensePlate: 'ABC1D23',
      chassis: 'chassis-1',
      renavam: '12345678901',
      year: 2024,
      modelId: model.id,
      createdBy: 'user-1',
    });

    const second = await useCase.execute({
      licensePlate: 'ABC1D23',
      chassis: 'chassis-2',
      renavam: '12345678902',
      year: 2024,
      modelId: model.id,
      createdBy: 'user-1',
    });

    expect(second.isError()).toBe(true);
    expect(second.getError()).toBeInstanceOf(DuplicateLicensePlateError);
  });
});
