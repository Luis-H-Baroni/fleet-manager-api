import { UserMapper } from '@src/modules/users/infrastructure/persistence/user.mapper';
import { UserOrmEntity } from '@src/modules/users/infrastructure/persistence/user.orm-entity';
import { User } from '@src/modules/users/domain/entities/user';

describe('UserMapper', () => {
  it('should convert ORM entity to domain entity', () => {
    const orm = new UserOrmEntity();
    orm.id = 'uuid-1';
    orm.nickname = 'aivacol';
    orm.name = 'Aivacol Admin';
    orm.email = 'admin@aivacol.com';
    orm.password_hash = 'hashed-password';
    orm.created_at = new Date('2024-01-01');
    orm.updated_at = new Date('2024-01-01');

    const domain = UserMapper.toDomain(orm);

    expect(domain).toBeInstanceOf(User);
    expect(domain.id).toBe('uuid-1');
    expect(domain.nickname).toBe('aivacol');
    expect(domain.passwordHash).toBe('hashed-password');
  });

  it('should convert domain entity to ORM entity', () => {
    const domain = new User(
      'uuid-1',
      'aivacol',
      'Aivacol Admin',
      'admin@aivacol.com',
      'hashed-password',
      new Date('2024-01-01'),
      new Date('2024-01-01'),
    );

    const orm = UserMapper.toOrm(domain);

    expect(orm).toBeInstanceOf(UserOrmEntity);
    expect(orm.nickname).toBe('aivacol');
    expect(orm.password_hash).toBe('hashed-password');
  });
});
