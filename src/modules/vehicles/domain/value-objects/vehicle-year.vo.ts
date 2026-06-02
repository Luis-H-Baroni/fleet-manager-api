import { Result } from '../../../../shared/result/result';
import { InvalidVehicleYearError } from '../errors/invalid-vehicle-year.error';

export class VehicleYear {
  public readonly value: number;

  private constructor(value: number) {
    this.value = value;
  }

  static create(year: number): Result<VehicleYear, InvalidVehicleYearError> {
    if (!VehicleYear.isValid(year)) {
      return Result.fail(new InvalidVehicleYearError(year));
    }
    return Result.ok(new VehicleYear(year));
  }

  private static isValid(year: number): boolean {
    if (!Number.isInteger(year)) return false;
    const maxYear = new Date().getFullYear() + 1;
    return year >= 1886 && year <= maxYear;
  }
}
