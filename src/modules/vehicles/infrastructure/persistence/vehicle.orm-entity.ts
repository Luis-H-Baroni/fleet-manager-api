import { Entity, Column } from 'typeorm';
import { BaseOrmEntity } from '../../../../shared/infrastructure/persistence/base.orm-entity';

@Entity('vehicles')
export class VehicleOrmEntity extends BaseOrmEntity {
  @Column({ unique: true })
  license_plate: string;

  @Column({ unique: true })
  chassis: string;

  @Column({ unique: true })
  renavam: string;

  @Column()
  year: number;

  @Column()
  model_id: string;
}
