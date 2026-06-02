import { BrandRepositoryInterface } from '@src/modules/brands/domain/interfaces/brand-repository.interface';
import { Brand } from '@src/modules/brands/domain/entities/brand';
import { Model } from '@src/modules/models/domain/entities/model';

export class InMemoryBrandRepository implements BrandRepositoryInterface {
  private brands: Brand[] = [];
  private models: Model[] = [];

  async save(brand: Brand): Promise<Brand> {
    const index = this.brands.findIndex((b) => b.id === brand.id);
    if (index >= 0) {
      this.brands[index] = brand;
    } else {
      this.brands.push(brand);
    }
    return brand;
  }

  async findById(id: string): Promise<Brand | null> {
    return this.brands.find((b) => b.id === id) ?? null;
  }

  async findAll(): Promise<Brand[]> {
    return [...this.brands];
  }

  async findByName(name: string): Promise<Brand | null> {
    return this.brands.find((b) => b.name === name) ?? null;
  }

  async delete(id: string): Promise<void> {
    this.brands = this.brands.filter((b) => b.id !== id);
  }

  async hasModelsByBrandId(brandId: string): Promise<boolean> {
    return this.models.some((m) => m.brandId === brandId);
  }

  async findModelsByBrandId(brandId: string): Promise<Model[]> {
    return this.models.filter((m) => m.brandId === brandId);
  }

  addModels(models: Model[]): void {
    this.models = models;
  }
}
