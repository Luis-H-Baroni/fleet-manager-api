import { ModelRepositoryInterface } from '@src/modules/models/domain/interfaces/model-repository.interface';
import { Model } from '@src/modules/models/domain/entities/model';

export class InMemoryModelRepository implements ModelRepositoryInterface {
  private models: Model[] = [];

  async save(model: Model): Promise<Model> {
    const index = this.models.findIndex((m) => m.id === model.id);
    if (index >= 0) {
      this.models[index] = model;
    } else {
      this.models.push(model);
    }
    return model;
  }

  async findById(id: string): Promise<Model | null> {
    return this.models.find((m) => m.id === id) ?? null;
  }

  async findAll(): Promise<Model[]> {
    return [...this.models];
  }

  async findByName(name: string): Promise<Model | null> {
    return this.models.find((m) => m.name === name) ?? null;
  }

  async delete(id: string): Promise<void> {
    this.models = this.models.filter((m) => m.id !== id);
  }

  async hasVehiclesByModelId(modelId: string): Promise<boolean> {
    !modelId;
    return false;
  }

  async findByBrandId(brandId: string): Promise<Model[]> {
    return this.models.filter((m) => m.brandId === brandId);
  }

  async existsByBrandId(brandId: string): Promise<boolean> {
    return this.models.some((m) => m.brandId === brandId);
  }
}
