import { Entity, Column } from 'typeorm';
import { BaseOrmEntity } from '../../../../shared/infrastructure/persistence/base.orm-entity';

@Entity('brands')
export class BrandOrmEntity extends BaseOrmEntity {
  @Column({ unique: true })
  name: string;
}
