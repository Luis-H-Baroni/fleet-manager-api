import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { VehicleRepositoryInterface } from '../../domain/interfaces/vehicle-repository.interface';
import { CacheServiceInterface } from '../../../../shared/application/interfaces/cache-service.interface';

@Injectable()
export class ListVehiclesUseCase {
  constructor(
    @Inject('VehicleRepositoryInterface')
    private readonly vehicleRepo: VehicleRepositoryInterface,
    @Inject('CacheServiceInterface')
    private readonly cache: CacheServiceInterface,
  ) {}

  async execute() {
    const cached = await this.cache.get<any[]>('vehicles:list');
    if (cached) {
      return Result.ok(cached);
    }

    const vehicles = await this.vehicleRepo.findAll();
    const serialized = vehicles.map((v) => this.serializeVehicle(v));
    await this.cache.set('vehicles:list', serialized);
    return Result.ok(serialized);
  }

  private serializeVehicle(vehicle: any) {
    return {
      id: vehicle.id,
      licensePlate: vehicle.licensePlate.value ?? vehicle.licensePlate,
      chassis: vehicle.chassis,
      renavam: vehicle.renavam,
      year: vehicle.year,
      modelId: vehicle.modelId,
      createdBy: vehicle.createdBy,
      createdAt: vehicle.createdAt,
      updatedAt: vehicle.updatedAt,
    };
  }
}
