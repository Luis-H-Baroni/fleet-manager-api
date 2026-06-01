import { DomainError } from './domain-error';

export class ModelNotFoundError extends DomainError {
  readonly errorCode = 'NOT_FOUND';
  constructor(id: string) {
    super(`Model not found with id ${id}`);
  }
}
