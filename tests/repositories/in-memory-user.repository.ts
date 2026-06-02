import { UserRepositoryInterface } from '@src/modules/users/domain/interfaces/user-repository.interface';
import { User } from '@src/modules/users/domain/entities/user';

export class InMemoryUserRepository implements UserRepositoryInterface {
  private users: User[] = [];

  async findByNickname(nickname: string): Promise<User | null> {
    return this.users.find((u) => u.nickname === nickname) ?? null;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((u) => u.email === email) ?? null;
  }

  async save(user: User): Promise<User> {
    this.users.push(user);
    return user;
  }
}
