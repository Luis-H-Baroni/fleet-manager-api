import { DomainEvent } from '../../../../shared/application/interfaces/event-publisher.interface';

export class VehicleUpdatedEvent implements DomainEvent {
  constructor(
    public readonly eventName: string,
    public readonly vehicleId: string,
    public readonly performedBy: string,
    public readonly timestamp: Date,
  ) {}
}
