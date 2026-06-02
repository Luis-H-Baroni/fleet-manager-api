import { DomainError } from '../../../../shared/errors/domain-error';

export class InvalidLicensePlateError extends DomainError {
  readonly errorCode = 'VALIDATION_ERROR';
  constructor(plate: string) {
    super(`Invalid license plate format: ${plate}`);
  }
}
