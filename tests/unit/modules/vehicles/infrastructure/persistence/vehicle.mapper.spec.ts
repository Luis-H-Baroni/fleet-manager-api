import { VehicleMapper } from '@src/modules/vehicles/infrastructure/persistence/vehicle.mapper';
import { VehicleOrmEntity } from '@src/modules/vehicles/infrastructure/persistence/vehicle.orm-entity';
import { Vehicle } from '@src/modules/vehicles/domain/entities/vehicle';
import { LicensePlate } from '@src/modules/vehicles/domain/value-objects/license-plate.vo';

describe('VehicleMapper', () => {
  it('should convert ORM entity to domain entity', () => {
    const orm = new VehicleOrmEntity();
    orm.id = 'uuid-1';
    orm.license_plate = 'ABC1D23';
    orm.chassis = '9BWZZZ377VT004251';
    orm.renavam = '12345678901';
    orm.year = 2024;
    orm.model_id = 'model-uuid';
    orm.created_by = 'user-id';
    orm.created_at = new Date('2024-01-01');
    orm.updated_at = new Date('2024-01-01');

    const domain = VehicleMapper.toDomain(orm);

    expect(domain).toBeInstanceOf(Vehicle);
    expect(domain.licensePlate.value).toBe('ABC1D23');
    expect(domain.chassis).toBe('9BWZZZ377VT004251');
    expect(domain.year).toBe(2024);
  });

  it('should convert domain entity to ORM entity', () => {
    const plateResult = LicensePlate.create('ABC1D23');
    const domain = new Vehicle(
      'uuid-1',
      plateResult.getValue(),
      '9BWZZZ377VT004251',
      '12345678901',
      2024,
      'model-uuid',
      'user-id',
      new Date('2024-01-01'),
      new Date('2024-01-01'),
    );

    const orm = VehicleMapper.toOrm(domain);

    expect(orm).toBeInstanceOf(VehicleOrmEntity);
    expect(orm.license_plate).toBe('ABC1D23');
    expect(orm.chassis).toBe('9BWZZZ377VT004251');
  });

  it('should survive round-trip without data loss', () => {
    const original = new VehicleOrmEntity();
    original.id = 'uuid-1';
    original.license_plate = 'ABC1D23';
    original.chassis = '9BWZZZ377VT004251';
    original.renavam = '12345678901';
    original.year = 2024;
    original.model_id = 'model-uuid';
    original.created_by = 'user-id';
    original.created_at = new Date('2024-01-01');
    original.updated_at = new Date('2024-01-02');

    const roundTripped = VehicleMapper.toOrm(VehicleMapper.toDomain(original));

    expect(roundTripped.id).toBe(original.id);
    expect(roundTripped.license_plate).toBe(original.license_plate);
    expect(roundTripped.chassis).toBe(original.chassis);
    expect(roundTripped.renavam).toBe(original.renavam);
    expect(roundTripped.year).toBe(original.year);
  });
});
