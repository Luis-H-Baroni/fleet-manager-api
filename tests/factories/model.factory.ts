import { Model } from '@src/modules/models/domain/entities/model';
import { v4 as uuidv4 } from 'uuid';

export class ModelFactory {
  static build(overrides?: Partial<Model>): Model {
    return new Model(
      overrides?.id ?? uuidv4(),
      overrides?.name ?? 'Test Model',
      overrides?.brandId ?? null,
      overrides?.createdBy ?? 'test-user',
      overrides?.createdAt ?? new Date(),
      overrides?.updatedAt ?? new Date(),
    );
  }

  static buildMany(count: number, overrides?: Partial<Model>): Model[] {
    return Array.from({ length: count }, (_, i) =>
      ModelFactory.build({ ...overrides, name: `Model ${i + 1}` }),
    );
  }
}
