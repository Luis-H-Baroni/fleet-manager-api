export abstract class DomainError {
  abstract readonly errorCode: string;
  readonly message: string;

  constructor(message: string) {
    this.message = message;
  }
}
