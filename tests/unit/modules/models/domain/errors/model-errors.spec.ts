import { DomainError } from '@src/shared/errors/domain-error';
import { ModelNotFoundError } from '@src/modules/models/domain/errors/model-not-found.error';
import { DuplicateModelNameError } from '@src/modules/models/domain/errors/duplicate-model-name.error';
import { ModelHasVehiclesError } from '@src/modules/models/domain/errors/model-has-vehicles.error';

describe('Model Domain Errors', () => {
  it('ModelNotFoundError should have correct errorCode and message', () => {
    const err = new ModelNotFoundError('uuid-2');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('NOT_FOUND');
    expect(err.message).toContain('uuid-2');
  });

  it('DuplicateModelNameError should have correct errorCode and message', () => {
    const err = new DuplicateModelNameError('Corolla');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('DUPLICATE_MODEL_NAME');
    expect(err.message).toContain('Corolla');
  });

  it('ModelHasVehiclesError should have correct errorCode and message', () => {
    const err = new ModelHasVehiclesError();
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('CONFLICT');
    expect(err.message).toContain('vehicles');
  });
});
