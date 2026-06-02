import { DomainError } from '../../../../shared/errors/domain-error';

export class BrandHasModelsError extends DomainError {
  readonly errorCode = 'CONFLICT';
  constructor() {
    super('Cannot delete brand because it has associated models');
  }
}
