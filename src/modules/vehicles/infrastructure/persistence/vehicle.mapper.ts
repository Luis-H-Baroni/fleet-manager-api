import { Vehicle } from '../../domain/entities/vehicle';
import { LicensePlate } from '../../domain/value-objects/license-plate.vo';
import { VehicleOrmEntity } from './vehicle.orm-entity';

export class VehicleMapper {
  static toDomain(orm: VehicleOrmEntity): Vehicle {
    const plateResult = LicensePlate.create(orm.license_plate);
    const plate = plateResult.isOk()
      ? plateResult.getValue()
      : ({ value: orm.license_plate } as LicensePlate);
    return new Vehicle(
      orm.id,
      plate,
      orm.chassis,
      orm.renavam,
      orm.year,
      orm.model_id,
      orm.created_by,
      orm.created_at,
      orm.updated_at,
    );
  }

  static toOrm(domain: Vehicle): VehicleOrmEntity {
    const orm = new VehicleOrmEntity();
    orm.id = domain.id;
    orm.license_plate = domain.licensePlate.value;
    orm.chassis = domain.chassis;
    orm.renavam = domain.renavam;
    orm.year = domain.year;
    orm.model_id = domain.modelId;
    orm.created_by = domain.createdBy;
    return orm;
  }
}
