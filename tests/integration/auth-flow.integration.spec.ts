import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthService } from '@src/modules/auth/application/auth.service';
import { User } from '@src/modules/users/domain/entities/user';
import { InMemoryUserRepository } from '../repositories/in-memory-user.repository';

describe('Auth login flow (integration)', () => {
  let authService: AuthService;
  let userRepo: InMemoryUserRepository;

  beforeEach(() => {
    userRepo = new InMemoryUserRepository();
    const jwtService = new JwtService({ secret: 'test-secret' });
    authService = new AuthService(userRepo as any, jwtService);
  });

  it('login with valid credentials returns JWT', async () => {
    const hash = await bcrypt.hash('password123', 10);
    const user = new User(
      'user-1',
      'john',
      'John Doe',
      'john@example.com',
      hash,
      new Date(),
      new Date(),
    );
    await userRepo.save(user);

    const result = await authService.login({
      nickname: 'john',
      password: 'password123',
    });

    expect(result.isOk()).toBe(true);
    expect(typeof result.getValue().access_token).toBe('string');
  });

  it('rejects wrong password', async () => {
    const hash = await bcrypt.hash('password123', 10);
    const user = new User(
      'user-1',
      'john',
      'John Doe',
      'john@example.com',
      hash,
      new Date(),
      new Date(),
    );
    await userRepo.save(user);

    const result = await authService.login({
      nickname: 'john',
      password: 'wrong-password',
    });

    expect(result.isError()).toBe(true);
  });

  it('rejects nonexistent user', async () => {
    const result = await authService.login({
      nickname: 'nonexistent',
      password: 'anything',
    });

    expect(result.isError()).toBe(true);
  });
});
