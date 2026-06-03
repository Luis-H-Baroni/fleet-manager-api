import { VehicleCreatedEvent } from '@src/modules/vehicles/domain/events/vehicle-created.event';
import { VehicleUpdatedEvent } from '@src/modules/vehicles/domain/events/vehicle-updated.event';
import { VehicleDeletedEvent } from '@src/modules/vehicles/domain/events/vehicle-deleted.event';

describe('Vehicle Domain Events', () => {
  it('VehicleCreatedEvent should store all fields', () => {
    const event = new VehicleCreatedEvent(
      'vehicle.created',
      'vehicle-1',
      'user-1',
      new Date('2024-01-01'),
    );

    expect(event.eventName).toBe('vehicle.created');
    expect(event.vehicleId).toBe('vehicle-1');
    expect(event.performedBy).toBe('user-1');
    expect(event.timestamp).toEqual(new Date('2024-01-01'));
  });

  it('VehicleUpdatedEvent should store all fields', () => {
    const event = new VehicleUpdatedEvent(
      'vehicle.updated',
      'vehicle-1',
      undefined,
      new Date('2024-01-01'),
    );

    expect(event.eventName).toBe('vehicle.updated');
    expect(event.vehicleId).toBe('vehicle-1');
    expect(event.performedBy).toBeUndefined();
  });

  it('VehicleDeletedEvent should store all fields', () => {
    const event = new VehicleDeletedEvent(
      'vehicle.deleted',
      'vehicle-1',
      undefined,
      new Date('2024-01-01'),
    );

    expect(event.eventName).toBe('vehicle.deleted');
    expect(event.vehicleId).toBe('vehicle-1');
  });
});
