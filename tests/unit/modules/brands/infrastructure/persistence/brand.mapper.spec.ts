import { BrandMapper } from '../../../../../../src/modules/brands/infrastructure/persistence/brand.mapper';
import { BrandOrmEntity } from '../../../../../../src/modules/brands/infrastructure/persistence/brand.orm-entity';
import { Brand } from '../../../../../../src/modules/brands/domain/entities/brand';

describe('BrandMapper', () => {
  it('should convert ORM entity to domain entity', () => {
    const orm = new BrandOrmEntity();
    orm.id = 'uuid-1';
    orm.name = 'Honda';
    orm.created_by = 'user-1';
    orm.created_at = new Date('2024-01-01');
    orm.updated_at = new Date('2024-01-01');

    const domain = BrandMapper.toDomain(orm);

    expect(domain).toBeInstanceOf(Brand);
    expect(domain.name).toBe('Honda');
  });

  it('should convert domain entity to ORM entity', () => {
    const domain = new Brand(
      'uuid-1',
      'Toyota',
      'user-1',
      new Date(),
      new Date(),
    );

    const orm = BrandMapper.toOrm(domain);

    expect(orm).toBeInstanceOf(BrandOrmEntity);
    expect(orm.name).toBe('Toyota');
  });

  it('should survive round-trip', () => {
    const original = new BrandOrmEntity();
    original.id = 'uuid-1';
    original.name = 'Hyundai';
    original.created_by = 'user-1';
    original.created_at = new Date('2024-01-01');
    original.updated_at = new Date('2024-01-02');

    const roundTripped = BrandMapper.toOrm(BrandMapper.toDomain(original));

    expect(roundTripped.id).toBe(original.id);
    expect(roundTripped.name).toBe(original.name);
  });
});
