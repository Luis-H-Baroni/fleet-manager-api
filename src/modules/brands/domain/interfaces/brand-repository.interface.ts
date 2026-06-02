import { Brand } from '../entities/brand';

export interface BrandRepositoryInterface {
  save(brand: Brand): Promise<Brand>;
  findById(id: string): Promise<Brand | null>;
  findAll(): Promise<Brand[]>;
  findByName(name: string): Promise<Brand | null>;
  delete(id: string): Promise<void>;
}
