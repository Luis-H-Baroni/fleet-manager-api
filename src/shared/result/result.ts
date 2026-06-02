export class Result<T, E = Error> {
  private constructor(
    private readonly value?: T,
    private readonly error?: E,
  ) {}

  static ok<T, E = Error>(value: T): Result<T, E> {
    return new Result<T, E>(value, undefined);
  }

  static fail<T = never, E = Error>(error: E): Result<T, E> {
    return new Result<T, E>(undefined, error);
  }

  isOk(): boolean {
    return this.error === undefined;
  }

  isError(): boolean {
    return this.error !== undefined;
  }

  getValue(): T {
    if (this.error !== undefined) {
      throw new Error('Cannot get value from a failed result');
    }
    return this.value as T;
  }

  getError(): E {
    if (this.error === undefined) {
      throw new Error('Cannot get error from a successful result');
    }
    return this.error;
  }
}
