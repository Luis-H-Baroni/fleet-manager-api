import { DomainError } from '../../../../shared/errors/domain-error';

export class DuplicateLicensePlateError extends DomainError {
  readonly errorCode = 'DUPLICATE_LICENSE_PLATE';
  constructor(plate: string) {
    super(`License plate ${plate} already exists`);
  }
}
