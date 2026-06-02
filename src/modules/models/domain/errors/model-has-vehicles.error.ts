import { DomainError } from '../../../../shared/errors/domain-error';

export class ModelHasVehiclesError extends DomainError {
  readonly errorCode = 'CONFLICT';
  constructor() {
    super('Cannot delete model because it has associated vehicles');
  }
}
