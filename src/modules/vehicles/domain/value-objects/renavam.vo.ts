import { Result } from '../../../../shared/result/result';
import { InvalidRenavamError } from '../errors/invalid-renavam.error';

export class Renavam {
  public readonly value: string;

  private constructor(value: string) {
    this.value = value;
  }

  static create(renavam: string): Result<Renavam, InvalidRenavamError> {
    if (!Renavam.isValid(renavam)) {
      return Result.fail(new InvalidRenavamError(renavam));
    }
    return Result.ok(new Renavam(renavam));
  }

  private static isValid(renavam: string): boolean {
    return /^[0-9]{9,11}$/.test(renavam);
  }
}
