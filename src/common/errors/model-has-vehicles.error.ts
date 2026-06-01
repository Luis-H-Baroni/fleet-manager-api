import { DomainError } from './domain-error';

export class ModelHasVehiclesError extends DomainError {
  readonly errorCode = 'CONFLICT';
  constructor() {
    super('Cannot delete model because it has associated vehicles');
  }
}
