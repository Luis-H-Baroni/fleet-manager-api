import { DomainEvent } from '../../../../shared/application/interfaces/event-publisher.interface';

export class VehicleCreatedEvent implements DomainEvent {
  constructor(
    public readonly eventName: string,
    public readonly vehicleId: string,
    public readonly performedBy: string,
    public readonly timestamp: Date,
  ) {}
}
