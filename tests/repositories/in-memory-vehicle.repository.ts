import { VehicleRepositoryInterface } from '@src/modules/vehicles/domain/interfaces/vehicle-repository.interface';
import { Vehicle } from '@src/modules/vehicles/domain/entities/vehicle';

export class InMemoryVehicleRepository implements VehicleRepositoryInterface {
  private vehicles: Vehicle[] = [];

  async save(vehicle: Vehicle): Promise<Vehicle> {
    const index = this.vehicles.findIndex((v) => v.id === vehicle.id);
    if (index >= 0) {
      this.vehicles[index] = vehicle;
    } else {
      this.vehicles.push(vehicle);
    }
    return vehicle;
  }

  async findById(id: string): Promise<Vehicle | null> {
    return this.vehicles.find((v) => v.id === id) ?? null;
  }

  async findAll(): Promise<Vehicle[]> {
    return [...this.vehicles];
  }

  async delete(id: string): Promise<void> {
    this.vehicles = this.vehicles.filter((v) => v.id !== id);
  }

  async existsByLicensePlate(plate: string): Promise<boolean> {
    return this.vehicles.some((v) => v.licensePlate.value === plate);
  }

  async existsByChassis(chassis: string): Promise<boolean> {
    return this.vehicles.some((v) => v.chassis === chassis);
  }

  async existsByRenavam(renavam: string): Promise<boolean> {
    return this.vehicles.some((v) => v.renavam === renavam);
  }
}
