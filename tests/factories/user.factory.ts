import { User } from '@src/modules/users/domain/entities/user';
import { v4 as uuidv4 } from 'uuid';

export class UserFactory {
  static build(overrides?: Partial<User>): User {
    return new User(
      overrides?.id ?? uuidv4(),
      overrides?.nickname ?? 'testuser',
      overrides?.name ?? 'Test User',
      overrides?.email ?? 'test@test.com',
      overrides?.passwordHash ?? '$2b$10$fakehash',
      overrides?.createdAt ?? new Date(),
      overrides?.updatedAt ?? new Date(),
    );
  }
}
