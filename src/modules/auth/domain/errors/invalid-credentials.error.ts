import { DomainError } from '../../../../shared/errors/domain-error';

export class InvalidCredentialsError extends DomainError {
  readonly errorCode = 'UNAUTHORIZED';
  constructor() {
    super('Invalid credentials');
  }
}
