import { Entity, Column } from 'typeorm';
import { BaseOrmEntity } from '../../../../infrastructure/persistence/base.orm-entity';

@Entity('models')
export class ModelOrmEntity extends BaseOrmEntity {
  @Column({ unique: true })
  name: string;

  @Column({ type: 'uniqueidentifier', nullable: true })
  brand_id: string | null;
}
