import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { VehicleRepositoryInterface } from '../../domain/interfaces/vehicle-repository.interface';
import { CacheServiceInterface } from '../../../../shared/application/interfaces/cache-service.interface';
import { VehicleNotFoundError } from '../../domain/errors/vehicle-not-found.error';
import { EventPublisherInterface } from '../../../../shared/application/interfaces/event-publisher.interface';
import { VehicleDeletedEvent } from '../../domain/events/vehicle-deleted.event';

export interface DeleteVehicleInput {
  id: string;
}

@Injectable()
export class DeleteVehicleUseCase {
  constructor(
    @Inject('VehicleRepositoryInterface')
    private readonly vehicleRepo: VehicleRepositoryInterface,
    @Inject('CacheServiceInterface')
    private readonly cache: CacheServiceInterface,
    @Inject('EventPublisherInterface')
    private readonly eventPublisher: EventPublisherInterface,
  ) {}

  async execute(input: DeleteVehicleInput) {
    const vehicle = await this.vehicleRepo.findById(input.id);
    if (!vehicle) {
      return Result.fail(new VehicleNotFoundError(input.id));
    }

    await this.vehicleRepo.delete(input.id);
    await this.cache.del('vehicles:list');
    await this.cache.del(`vehicles:detail:${input.id}`);
    await this.eventPublisher.publish(
      new VehicleDeletedEvent(
        'vehicle.deleted',
        input.id,
        undefined,
        new Date(),
      ),
    );
    return Result.ok(null);
  }
}
