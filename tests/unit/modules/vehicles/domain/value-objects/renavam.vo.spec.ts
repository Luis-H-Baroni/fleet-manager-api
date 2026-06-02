import { Renavam } from '@src/modules/vehicles/domain/value-objects/renavam.vo';
import { InvalidRenavamError } from '@src/modules/vehicles/domain/errors/invalid-renavam.error';

describe('Renavam', () => {
  it('should create valid 11-digit renavam', () => {
    const result = Renavam.create('12345678901');

    expect(result.isOk()).toBe(true);
    expect(result.getValue().value).toBe('12345678901');
  });

  it('should create valid 9-digit renavam', () => {
    const result = Renavam.create('123456789');

    expect(result.isOk()).toBe(true);
    expect(result.getValue().value).toBe('123456789');
  });

  it('should reject renavam with less than 9 digits', () => {
    const result = Renavam.create('12345678');

    expect(result.isError()).toBe(true);
    expect(result.getError()).toBeInstanceOf(InvalidRenavamError);
  });

  it('should reject renavam with more than 11 digits', () => {
    const result = Renavam.create('123456789012');

    expect(result.isError()).toBe(true);
  });

  it('should reject renavam with letters', () => {
    const result = Renavam.create('1234AB67890');

    expect(result.isError()).toBe(true);
  });

  it('should reject empty renavam', () => {
    const result = Renavam.create('');

    expect(result.isError()).toBe(true);
  });
});
