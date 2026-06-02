import { LicensePlate } from '@src/modules/vehicles/domain/value-objects/license-plate.vo';
import { InvalidLicensePlateError } from '@src/modules/vehicles/domain/errors/invalid-license-plate.error';

describe('LicensePlate', () => {
  it('should create valid Mercosul plate ABC1D23', () => {
    const result = LicensePlate.create('ABC1D23');

    expect(result.isOk()).toBe(true);
    expect(result.getValue().value).toBe('ABC1D23');
  });

  it('should create valid old-format plate ABC1234', () => {
    const result = LicensePlate.create('ABC1234');

    expect(result.isOk()).toBe(true);
    expect(result.getValue().value).toBe('ABC1234');
  });

  it('should normalize plate to uppercase', () => {
    const result = LicensePlate.create('abc1d23');

    expect(result.isOk()).toBe(true);
    expect(result.getValue().value).toBe('ABC1D23');
  });

  it('should reject invalid plate format', () => {
    const result = LicensePlate.create('INVALIDA');

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(InvalidLicensePlateError);
  });

  it('should reject empty plate', () => {
    const result = LicensePlate.create('');

    expect(result.isError()).toBe(true);
  });

  it('should reject plate with special characters', () => {
    const result = LicensePlate.create('ABC@123');

    expect(result.isError()).toBe(true);
  });
});
