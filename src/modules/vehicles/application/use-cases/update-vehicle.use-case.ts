import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { VehicleRepositoryInterface } from '../../domain/interfaces/vehicle-repository.interface';
import { ModelRepositoryInterface } from '../../../models/domain/interfaces/model-repository.interface';
import { CacheServiceInterface } from '../../../../shared/application/interfaces/cache-service.interface';
import { Vehicle } from '../../domain/entities/vehicle';
import { LicensePlate } from '../../domain/value-objects/license-plate.vo';
import { Renavam } from '../../domain/value-objects/renavam.vo';
import { VehicleYear } from '../../domain/value-objects/vehicle-year.vo';
import { VehicleNotFoundError } from '../../domain/errors/vehicle-not-found.error';
import { DuplicateLicensePlateError } from '../../domain/errors/duplicate-license-plate.error';
import { DuplicateChassisError } from '../../domain/errors/duplicate-chassis.error';
import { DuplicateRenavamError } from '../../domain/errors/duplicate-renavam.error';
import { ModelNotFoundError } from '../../../models/domain/errors/model-not-found.error';
import { EventPublisherInterface } from '../../../../shared/application/interfaces/event-publisher.interface';
import { VehicleUpdatedEvent } from '../../domain/events/vehicle-updated.event';

export interface UpdateVehicleInput {
  id: string;
  licensePlate?: string;
  chassis?: string;
  renavam?: string;
  year?: number;
  modelId?: string;
}

@Injectable()
export class UpdateVehicleUseCase {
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

  async execute(input: UpdateVehicleInput) {
    const vehicle = await this.vehicleRepo.findById(input.id);
    if (!vehicle) {
      return Result.fail(new VehicleNotFoundError(input.id));
    }

    const newPlateStr = input.licensePlate ?? vehicle.licensePlate.value;
    const newChassis = input.chassis ?? vehicle.chassis;
    const newRenavamStr = input.renavam ?? vehicle.renavam;
    const newYear = input.year ?? vehicle.year;
    const newModelId = input.modelId ?? vehicle.modelId;

    if (newPlateStr !== vehicle.licensePlate.value) {
      const plateResult = LicensePlate.create(newPlateStr);
      if (plateResult.isError()) return Result.fail(plateResult.getError());

      if (await this.vehicleRepo.existsByLicensePlate(newPlateStr)) {
        return Result.fail(new DuplicateLicensePlateError(newPlateStr));
      }
    }

    if (newChassis !== vehicle.chassis) {
      if (await this.vehicleRepo.existsByChassis(newChassis)) {
        return Result.fail(new DuplicateChassisError(newChassis));
      }
    }

    if (newRenavamStr !== vehicle.renavam) {
      const renavamResult = Renavam.create(newRenavamStr);
      if (renavamResult.isError()) return Result.fail(renavamResult.getError());

      if (await this.vehicleRepo.existsByRenavam(newRenavamStr)) {
        return Result.fail(new DuplicateRenavamError(newRenavamStr));
      }
    }

    if (input.year !== undefined) {
      const yearResult = VehicleYear.create(input.year);
      if (yearResult.isError()) return Result.fail(yearResult.getError());
    }

    if (input.modelId && input.modelId !== vehicle.modelId) {
      const model = await this.modelRepo.findById(input.modelId);
      if (!model) {
        return Result.fail(new ModelNotFoundError(input.modelId));
      }
    }

    const plateResult = LicensePlate.create(newPlateStr);
    if (plateResult.isError()) return Result.fail(plateResult.getError());

    const updated = new Vehicle(
      vehicle.id,
      plateResult.getValue(),
      newChassis,
      newRenavamStr,
      newYear,
      newModelId,
      vehicle.createdBy,
      vehicle.createdAt,
      new Date(),
    );

    const saved = await this.vehicleRepo.save(updated);
    await this.cache.del('vehicles:list');
    await this.cache.del(`vehicles:detail:${input.id}`);
    await this.eventPublisher.publish(
      new VehicleUpdatedEvent(
        'vehicle.updated',
        input.id,
        undefined,
        new Date(),
      ),
    );
    return Result.ok(saved);
  }
}
