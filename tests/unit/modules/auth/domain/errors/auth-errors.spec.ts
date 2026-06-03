import { DomainError } from '@src/shared/errors/domain-error';
import { InvalidCredentialsError } from '@src/modules/auth/domain/errors/invalid-credentials.error';

describe('Auth Domain Errors', () => {
  it('InvalidCredentialsError should have correct errorCode and message', () => {
    const err = new InvalidCredentialsError();
    expect(err).toBeInstanceOf(DomainError);
    expect(err.errorCode).toBe('UNAUTHORIZED');
    expect(err.message).toContain('Invalid credentials');
  });
});
