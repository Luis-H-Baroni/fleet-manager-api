import { Entity, Column } from 'typeorm';
import { BaseOrmEntity } from '../../../../infrastructure/persistence/base.orm-entity';

@Entity('users')
export class UserOrmEntity extends BaseOrmEntity {
  @Column({ unique: true })
  nickname: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password_hash: string;
}
