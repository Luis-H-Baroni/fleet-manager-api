import { VehicleYear } from '@src/modules/vehicles/domain/value-objects/vehicle-year.vo';
import { InvalidVehicleYearError } from '@src/modules/vehicles/domain/errors/invalid-vehicle-year.error';

describe('VehicleYear', () => {
  it('should create valid year 2024', () => {
    const result = VehicleYear.create(2024);

    expect(result.isOk()).toBe(true);
    expect(result.getValue().value).toBe(2024);
  });

  it('should create valid year 1886 (first car)', () => {
    const result = VehicleYear.create(1886);

    expect(result.isOk()).toBe(true);
  });

  it('should create valid year for next year (current + 1)', () => {
    const result = VehicleYear.create(new Date().getFullYear() + 1);

    expect(result.isOk()).toBe(true);
  });

  it('should reject year before 1886', () => {
    const result = VehicleYear.create(1800);

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(InvalidVehicleYearError);
  });

  it('should reject year beyond current + 1', () => {
    const result = VehicleYear.create(new Date().getFullYear() + 2);

    expect(result.isError()).toBe(true);
  });

  it('should reject non-integer year', () => {
    const result = VehicleYear.create(2024.5);

    expect(result.isError()).toBe(true);
  });
});
