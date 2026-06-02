import { DomainError } from '../../../../shared/errors/domain-error';

export class InvalidVehicleYearError extends DomainError {
  readonly errorCode = 'VALIDATION_ERROR';
  constructor(year: number) {
    super(
      `Invalid vehicle year: ${year}. Must be between 1886 and ${new Date().getFullYear() + 1}`,
    );
  }
}
