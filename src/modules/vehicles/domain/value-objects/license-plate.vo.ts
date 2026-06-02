import { Result } from '../../../../shared/result/result';
import { InvalidLicensePlateError } from '../errors/invalid-license-plate.error';

export class LicensePlate {
  public readonly value: string;

  private constructor(value: string) {
    this.value = value;
  }

  static create(plate: string): Result<LicensePlate, InvalidLicensePlateError> {
    if (!LicensePlate.isValid(plate)) {
      return Result.fail(new InvalidLicensePlateError(plate));
    }
    return Result.ok(new LicensePlate(plate.toUpperCase()));
  }

  private static isValid(plate: string): boolean {
    const mercosul = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/i;
    const oldFormat = /^[A-Z]{3}[0-9]{4}$/i;
    return mercosul.test(plate) || oldFormat.test(plate);
  }
}
