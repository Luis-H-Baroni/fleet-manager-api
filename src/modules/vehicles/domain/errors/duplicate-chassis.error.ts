import { DomainError } from '../../../../shared/errors/domain-error';

export class DuplicateChassisError extends DomainError {
  readonly errorCode = 'DUPLICATE_CHASSIS';
  constructor(chassis: string) {
    super(`Chassis ${chassis} already exists`);
  }
}
