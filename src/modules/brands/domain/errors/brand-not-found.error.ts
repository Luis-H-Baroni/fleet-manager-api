import { DomainError } from '../../../../shared/errors/domain-error';

export class BrandNotFoundError extends DomainError {
  readonly errorCode = 'NOT_FOUND';
  constructor(id: string) {
    super(`Brand not found with id ${id}`);
  }
}
