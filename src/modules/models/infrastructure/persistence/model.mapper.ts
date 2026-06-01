import { Model } from '../../domain/entities/model';
import { ModelOrmEntity } from './model.orm-entity';

export class ModelMapper {
  static toDomain(orm: ModelOrmEntity): Model {
    return new Model(
      orm.id,
      orm.name,
      orm.brand_id,
      orm.created_by,
      orm.created_at,
      orm.updated_at,
    );
  }

  static toOrm(domain: Model): ModelOrmEntity {
    const orm = new ModelOrmEntity();
    orm.id = domain.id;
    orm.name = domain.name;
    orm.brand_id = domain.brandId;
    orm.created_by = domain.createdBy;
    return orm;
  }
}
