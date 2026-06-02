import { DomainError } from '../../../../shared/errors/domain-error';

export class VehicleNotFoundError extends DomainError {
  readonly errorCode = 'NOT_FOUND';
  constructor(id: string) {
    super(`Vehicle not found with id ${id}`);
  }
}
