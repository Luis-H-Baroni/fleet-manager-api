import { DomainError } from '../../../../shared/errors/domain-error';

export class DuplicateModelNameError extends DomainError {
  readonly errorCode = 'DUPLICATE_MODEL_NAME';
  constructor(name: string) {
    super(`Model name '${name}' already exists`);
  }
}
