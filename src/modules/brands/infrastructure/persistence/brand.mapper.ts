import { Brand } from '../../domain/entities/brand';
import { BrandOrmEntity } from './brand.orm-entity';

export class BrandMapper {
  static toDomain(orm: BrandOrmEntity): Brand {
    return new Brand(
      orm.id,
      orm.name,
      orm.created_by,
      orm.created_at,
      orm.updated_at,
    );
  }

  static toOrm(domain: Brand): BrandOrmEntity {
    const orm = new BrandOrmEntity();
    orm.id = domain.id;
    orm.name = domain.name;
    orm.created_by = domain.createdBy;
    return orm;
  }
}
