import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Result } from '../../../../shared/result/result';
import { VehicleRepositoryInterface } from '../../domain/interfaces/vehicle-repository.interface';
import { ModelRepositoryInterface } from '../../../models/domain/interfaces/model-repository.interface';
import { CacheServiceInterface } from '../../../../shared/application/interfaces/cache-service.interface';
import { Vehicle } from '../../domain/entities/vehicle';
import { LicensePlate } from '../../domain/value-objects/license-plate.vo';
import { Renavam } from '../../domain/value-objects/renavam.vo';
import { VehicleYear } from '../../domain/value-objects/vehicle-year.vo';
import { DuplicateLicensePlateError } from '../../domain/errors/duplicate-license-plate.error';
import { DuplicateChassisError } from '../../domain/errors/duplicate-chassis.error';
import { DuplicateRenavamError } from '../../domain/errors/duplicate-renavam.error';
import { ModelNotFoundError } from '../../../models/domain/errors/model-not-found.error';
import { EventPublisherInterface } from '../../../../shared/application/interfaces/event-publisher.interface';
import { VehicleCreatedEvent } from '../../domain/events/vehicle-created.event';

export interface CreateVehicleInput {
  licensePlate: string;
  chassis: string;
  renavam: string;
  year: number;
  modelId: string;
  createdBy: string;
}

@Injectable()
export class CreateVehicleUseCase {
  constructor(
    @Inject('VehicleRepositoryInterface')
    private readonly vehicleRepo: VehicleRepositoryInterface,
    @Inject('ModelRepositoryInterface')
    private readonly modelRepo: ModelRepositoryInterface,
    @Inject('CacheServiceInterface')
    private readonly cache: CacheServiceInterface,
    @Inject('EventPublisherInterface')
    private readonly eventPublisher: EventPublisherInterface,
  ) {}

  async execute(input: CreateVehicleInput) {
    const model = await this.modelRepo.findById(input.modelId);
    if (!model) {
      return Result.fail(new ModelNotFoundError(input.modelId));
    }

    const plateResult = LicensePlate.create(input.licensePlate);
    if (plateResult.isError()) return Result.fail(plateResult.getError());

    const renavamResult = Renavam.create(input.renavam);
    if (renavamResult.isError()) return Result.fail(renavamResult.getError());

    const yearResult = VehicleYear.create(input.year);
    if (yearResult.isError()) return Result.fail(yearResult.getError());

    if (await this.vehicleRepo.existsByLicensePlate(input.licensePlate)) {
      return Result.fail(new DuplicateLicensePlateError(input.licensePlate));
    }
    if (await this.vehicleRepo.existsByChassis(input.chassis)) {
      return Result.fail(new DuplicateChassisError(input.chassis));
    }
    if (await this.vehicleRepo.existsByRenavam(input.renavam)) {
      return Result.fail(new DuplicateRenavamError(input.renavam));
    }

    const now = new Date();
    const vehicle = new Vehicle(
      uuidv4(),
      plateResult.getValue(),
      input.chassis,
      renavamResult.getValue().value,
      yearResult.getValue().value,
      input.modelId,
      input.createdBy,
      now,
      now,
    );

    const saved = await this.vehicleRepo.save(vehicle);
    await this.cache.del('vehicles:list');
    await this.eventPublisher.publish(
      new VehicleCreatedEvent(
        'vehicle.created',
        saved.id,
        input.createdBy,
        new Date(),
      ),
    );
    return Result.ok(saved);
  }
}
