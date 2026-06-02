import { AuthService } from '@src/modules/auth/application/auth.service';
import { UserRepositoryInterface } from '@src/modules/users/domain/interfaces/user-repository.interface';
import { User } from '@src/modules/users/domain/entities/user';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt', () => ({
  compare: jest.fn(),
}));

describe('AuthService', () => {
  let authService: AuthService;
  let userRepo: jest.Mocked<UserRepositoryInterface>;
  let jwtService: jest.Mocked<JwtService>;

  const mockUser = new User(
    'uuid-1',
    'aivacol',
    'Aivacol Admin',
    'admin@aivacol.com',
    '$2b$10$validBcryptHashHere',
    new Date(),
    new Date(),
  );

  beforeEach(async () => {
    userRepo = {
      findByNickname: jest.fn(),
      findByEmail: jest.fn(),
      save: jest.fn(),
    };

    jwtService = {
      sign: jest.fn().mockReturnValue('mock-jwt-token'),
    } as any;

    authService = new AuthService(userRepo, jwtService);
  });

  it('should return access_token for valid credentials', async () => {
    userRepo.findByNickname.mockResolvedValue(mockUser);
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);

    const result = await authService.login({
      nickname: 'aivacol',
      password: 'aivacol@2024',
    });

    expect(result.isOk()).toBe(true);
    expect(result.getValue()).toHaveProperty('access_token');
    expect(jwtService.sign).toHaveBeenCalledWith({
      sub: mockUser.id,
      nickname: mockUser.nickname,
    });
  });

  it('should return Result.fail for invalid credentials', async () => {
    userRepo.findByNickname.mockResolvedValue(null);

    const result = await authService.login({
      nickname: 'wrong',
      password: 'wrong',
    });

    expect(result.isError()).toBe(true);
  });

  it('should return Result.fail when password does not match', async () => {
    userRepo.findByNickname.mockResolvedValue(mockUser);
    (bcrypt.compare as jest.Mock).mockResolvedValue(false);

    const result = await authService.login({
      nickname: 'aivacol',
      password: 'wrong-password',
    });

    expect(result.isError()).toBe(true);
  });
});
