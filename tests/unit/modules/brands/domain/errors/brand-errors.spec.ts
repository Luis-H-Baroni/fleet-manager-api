import { DomainError } from '@src/shared/errors/domain-error';
import { BrandNotFoundError } from '@src/modules/brands/domain/errors/brand-not-found.error';
import { DuplicateBrandNameError } from '@src/modules/brands/domain/errors/duplicate-brand-name.error';
import { BrandHasModelsError } from '@src/modules/brands/domain/errors/brand-has-models.error';

describe('Brand Domain Errors', () => {
  it('BrandNotFoundError should have correct errorCode and message', () => {
    const err = new BrandNotFoundError('uuid-3');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('NOT_FOUND');
    expect(err.message).toContain('uuid-3');
  });

  it('DuplicateBrandNameError should have correct errorCode and message', () => {
    const err = new DuplicateBrandNameError('Toyota');
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('DUPLICATE_BRAND_NAME');
    expect(err.message).toContain('Toyota');
  });

  it('BrandHasModelsError should have correct errorCode and message', () => {
    const err = new BrandHasModelsError();
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('CONFLICT');
    expect(err.message).toContain('models');
  });
});
