import { Entity, Column } from 'typeorm';
import { Exclude } from 'class-transformer';
import { BaseOrmEntity } from '../../../../shared/infrastructure/persistence/base.orm-entity';

@Entity('users')
export class UserOrmEntity extends BaseOrmEntity {
  @Column({ unique: true })
  nickname: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  @Exclude()
  password_hash: string;
}
