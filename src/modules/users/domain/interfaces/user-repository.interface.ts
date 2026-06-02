import { User } from '../entities/user';

export interface UserRepositoryInterface {
  findByNickname(nickname: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<User>;
}
