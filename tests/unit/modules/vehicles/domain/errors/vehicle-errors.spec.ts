import { DomainError } from '@src/shared/errors/domain-error';
import { VehicleNotFoundError } from '@src/modules/vehicles/domain/errors/vehicle-not-found.error';
import { DuplicateLicensePlateError } from '@src/modules/vehicles/domain/errors/duplicate-license-plate.error';
import { DuplicateChassisError } from '@src/modules/vehicles/domain/errors/duplicate-chassis.error';
import { DuplicateRenavamError } from '@src/modules/vehicles/domain/errors/duplicate-renavam.error';
import { InvalidLicensePlateError } from '@src/modules/vehicles/domain/errors/invalid-license-plate.error';
import { InvalidRenavamError } from '@src/modules/vehicles/domain/errors/invalid-renavam.error';
import { InvalidVehicleYearError } from '@src/modules/vehicles/domain/errors/invalid-vehicle-year.error';

describe('Vehicle Domain Errors', () => {
  it('VehicleNotFoundError should have correct errorCode and message', () => {
    const err = new VehicleNotFoundError('uuid-1');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('NOT_FOUND');
    expect(err.message).toContain('uuid-1');
  });

  it('DuplicateLicensePlateError should have correct errorCode and message', () => {
    const err = new DuplicateLicensePlateError('ABC-1234');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('DUPLICATE_LICENSE_PLATE');
    expect(err.message).toContain('ABC-1234');
  });

  it('DuplicateChassisError should have correct errorCode and message', () => {
    const err = new DuplicateChassisError('CHASSIS-001');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('DUPLICATE_CHASSIS');
    expect(err.message).toContain('CHASSIS-001');
  });

  it('DuplicateRenavamError should have correct errorCode and message', () => {
    const err = new DuplicateRenavamError('12345678901');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('DUPLICATE_RENAVAM');
    expect(err.message).toContain('12345678901');
  });

  it('InvalidLicensePlateError should have correct errorCode and message', () => {
    const err = new InvalidLicensePlateError('INVALID');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('VALIDATION_ERROR');
    expect(err.message).toContain('INVALID');
  });

  it('InvalidRenavamError should have correct errorCode and message', () => {
    const err = new InvalidRenavamError('abc');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('VALIDATION_ERROR');
    expect(err.message).toContain('abc');
  });

  it('InvalidVehicleYearError should have correct errorCode and message', () => {
    const err = new InvalidVehicleYearError(1800);
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('VALIDATION_ERROR');
    expect(err.message).toContain('1800');
  });
});
