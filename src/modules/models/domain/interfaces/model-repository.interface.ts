import { Model } from '../entities/model';

export interface ModelRepositoryInterface {
  save(model: Model): Promise<Model>;
  findById(id: string): Promise<Model | null>;
  findAll(): Promise<Model[]>;
  findByName(name: string): Promise<Model | null>;
  delete(id: string): Promise<void>;
  hasVehiclesByModelId(modelId: string): Promise<boolean>;
  findByBrandId(brandId: string): Promise<Model[]>;
  existsByBrandId(brandId: string): Promise<boolean>;
}
