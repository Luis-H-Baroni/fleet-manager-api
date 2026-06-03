import { Result } from '@src/shared/result/result';

describe('Result', () => {
  describe('ok', () => {
    it('should create a successful result with value', () => {
      const result = Result.ok('test-value');

      expect(result.isOk()).toBe(true);
      expect(result.isError()).toBe(false);
      expect(result.getValue()).toBe('test-value');
    });

    it('should create a successful result with object value', () => {
      const obj = { id: '1', name: 'test' };
      const result = Result.ok(obj);

      expect(result.getValue()).toEqual(obj);
    });
  });

  describe('fail', () => {
    it('should create a failed result with error', () => {
      const error = new Error('something went wrong');
      const result = Result.fail(error);

      expect(result.isOk()).toBe(false);
      expect(result.isError()).toBe(true);
      expect(result.getError()).toBe(error);
    });
  });

  describe('edge cases', () => {
    it('should not throw when calling getValue on fail', () => {
      const result = Result.fail(new Error('fail'));
      expect(() => result.getValue()).toThrow();
    });

    it('should not throw when calling getError on ok', () => {
      const result = Result.ok('value');
      expect(() => result.getError()).toThrow();
    });
  });

  describe('ok with edge values', () => {
    it('should handle null value', () => {
      const result = Result.ok<null>(null);

      expect(result.isOk()).toBe(true);
      expect(result.getValue()).toBeNull();
    });

    it('should handle array value', () => {
      const result = Result.ok([1, 2, 3]);

      expect(result.isOk()).toBe(true);
      expect(result.getValue()).toEqual([1, 2, 3]);
    });

    it('should handle undefined value', () => {
      const result = Result.ok(undefined);

      expect(result.isOk()).toBe(true);
      expect(result.getValue()).toBeUndefined();
    });
  });

  describe('fail with custom error', () => {
    it('should handle custom error types', () => {
      class CustomError {
        readonly code = 'CUSTOM';
        constructor(public message: string) {}
      }

      const error = new CustomError('custom error');
      const result = Result.fail<any, CustomError>(error);

      expect(result.isError()).toBe(true);
      expect(result.getError().code).toBe('CUSTOM');
      expect(result.getError().message).toBe('custom error');
    });
  });
});
