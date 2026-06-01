import { User } from '../../domain/entities/user';
import { UserOrmEntity } from './user.orm-entity';

export class UserMapper {
  static toDomain(orm: UserOrmEntity): User {
    return new User(
      orm.id,
      orm.nickname,
      orm.name,
      orm.email,
      orm.password_hash,
      orm.created_at,
      orm.updated_at,
    );
  }

  static toOrm(domain: User): UserOrmEntity {
    const orm = new UserOrmEntity();
    orm.id = domain.id;
    orm.nickname = domain.nickname;
    orm.name = domain.name;
    orm.email = domain.email;
    orm.password_hash = domain.passwordHash;
    orm.created_by = domain.nickname;
    return orm;
  }
}
