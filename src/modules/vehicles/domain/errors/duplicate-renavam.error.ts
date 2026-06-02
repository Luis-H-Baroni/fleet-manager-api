import { DomainError } from '../../../../shared/errors/domain-error';

export class DuplicateRenavamError extends DomainError {
  readonly errorCode = 'DUPLICATE_RENAVAM';
  constructor(renavam: string) {
    super(`Renavam ${renavam} already exists`);
  }
}
