import { ModelMapper } from '@src/modules/models/infrastructure/persistence/model.mapper';
import { ModelOrmEntity } from '@src/modules/models/infrastructure/persistence/model.orm-entity';
import { Model } from '@src/modules/models/domain/entities/model';

describe('ModelMapper', () => {
  it('should convert ORM entity to domain entity', () => {
    const orm = new ModelOrmEntity();
    orm.id = 'uuid-1';
    orm.name = 'Civic';
    orm.brand_id = null;
    orm.created_by = 'aivacol';
    orm.created_at = new Date('2024-01-01');
    orm.updated_at = new Date('2024-01-01');

    const domain = ModelMapper.toDomain(orm);

    expect(domain).toBeInstanceOf(Model);
    expect(domain.id).toBe('uuid-1');
    expect(domain.name).toBe('Civic');
  });

  it('should convert domain entity to ORM entity', () => {
    const domain = new Model(
      'uuid-1',
      'Civic',
      null,
      'aivacol',
      new Date('2024-01-01'),
      new Date('2024-01-01'),
    );

    const orm = ModelMapper.toOrm(domain);

    expect(orm).toBeInstanceOf(ModelOrmEntity);
    expect(orm.name).toBe('Civic');
    expect(orm.brand_id).toBeNull();
  });

  it('should survive round-trip without data loss', () => {
    const original = new ModelOrmEntity();
    original.id = 'uuid-1';
    original.name = 'Corolla';
    original.brand_id = null;
    original.created_by = 'aivacol';
    original.created_at = new Date('2024-01-01');
    original.updated_at = new Date('2024-01-02');

    const roundTripped = ModelMapper.toOrm(ModelMapper.toDomain(original));

    expect(roundTripped.id).toBe(original.id);
    expect(roundTripped.name).toBe(original.name);
    expect(roundTripped.brand_id).toBe(original.brand_id);
  });
});
