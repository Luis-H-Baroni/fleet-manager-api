import { Vehicle } from '../entities/vehicle';

export interface VehicleRepositoryInterface {
  save(vehicle: Vehicle): Promise<Vehicle>;
  findById(id: string): Promise<Vehicle | null>;
  findAll(): Promise<Vehicle[]>;
  delete(id: string): Promise<void>;
  existsByLicensePlate(plate: string): Promise<boolean>;
  existsByChassis(chassis: string): Promise<boolean>;
  existsByRenavam(renavam: string): Promise<boolean>;
}
