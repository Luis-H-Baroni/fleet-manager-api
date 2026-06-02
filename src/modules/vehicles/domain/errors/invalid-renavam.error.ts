import { DomainError } from '../../../../shared/errors/domain-error';

export class InvalidRenavamError extends DomainError {
  readonly errorCode = 'VALIDATION_ERROR';
  constructor(renavam: string) {
    super(`Invalid renavam format: ${renavam}. Must be 9 to 11 digits`);
  }
}
