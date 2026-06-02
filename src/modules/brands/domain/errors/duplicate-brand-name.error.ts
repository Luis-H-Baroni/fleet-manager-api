import { DomainError } from '../../../../shared/errors/domain-error';

export class DuplicateBrandNameError extends DomainError {
  readonly errorCode = 'DUPLICATE_BRAND_NAME';
  constructor(name: string) {
    super(`Brand name '${name}' already exists`);
  }
}
