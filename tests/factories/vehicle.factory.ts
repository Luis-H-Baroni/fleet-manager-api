import { Vehicle } from '@src/modules/vehicles/domain/entities/vehicle';
import { LicensePlate } from '@src/modules/vehicles/domain/value-objects/license-plate.vo';
import { v4 as uuidv4 } from 'uuid';

export class VehicleFactory {
  static build(overrides?: Partial<Vehicle>): Vehicle {
    const plateResult = LicensePlate.create(
      overrides?.licensePlate?.value ?? 'ABC1D23',
    );
    return new Vehicle(
      overrides?.id ?? uuidv4(),
      plateResult.getValue(),
      overrides?.chassis ?? '9BWZZZ377VT004251',
      overrides?.renavam ?? '12345678901',
      overrides?.year ?? 2024,
      overrides?.modelId ?? uuidv4(),
      overrides?.createdBy ?? 'test-user',
      overrides?.createdAt ?? new Date(),
      overrides?.updatedAt ?? new Date(),
    );
  }

  static buildMany(count: number, overrides?: Partial<Vehicle>): Vehicle[] {
    return Array.from({ length: count }, (_, i) => {
      const plate = `ABC${i}D${String(i).padStart(2, '0')}`;
      const plateResult = LicensePlate.create(plate);
      return new Vehicle(
        uuidv4(),
        plateResult.getValue(),
        `chassis-${i}`,
        `renavam-${String(i).padStart(11, '0')}`,
        2024,
        overrides?.modelId ?? uuidv4(),
        'test-user',
        new Date(),
        new Date(),
      );
    });
  }
}
