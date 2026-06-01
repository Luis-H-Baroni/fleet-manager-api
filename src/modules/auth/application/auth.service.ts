import { Injectable, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Result } from '../../../common/result/result';
import { UserRepositoryInterface } from '../../users/domain/repositories/user-repository.interface';
import { InvalidCredentialsError } from '../../../common/errors/invalid-credentials.error';

export interface LoginDto {
  nickname: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
}

@Injectable()
export class AuthService {
  constructor(
    @Inject('UserRepositoryInterface')
    private readonly userRepo: UserRepositoryInterface,
    private readonly jwtService: JwtService,
  ) {}

  async login(
    dto: LoginDto,
  ): Promise<Result<LoginResponse, InvalidCredentialsError>> {
    const user = await this.userRepo.findByNickname(dto.nickname);
    if (!user) {
      return Result.fail(new InvalidCredentialsError());
    }

    const passwordMatches = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );
    if (!passwordMatches) {
      return Result.fail(new InvalidCredentialsError());
    }

    const payload = { sub: user.id, nickname: user.nickname };
    const token = this.jwtService.sign(payload);

    return Result.ok({ access_token: token });
  }
}
