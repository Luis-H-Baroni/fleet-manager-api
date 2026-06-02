import { Injectable, Inject } from '@nestjs/common';
import { Result } from '../../../../shared/result/result';
import { VehicleRepositoryInterface } from '../../domain/interfaces/vehicle-repository.interface';
import { CacheServiceInterface } from '../../../../shared/application/interfaces/cache-service.interface';
import { VehicleNotFoundError } from '../../domain/errors/vehicle-not-found.error';

export interface GetVehicleInput {
  id: string;
}

@Injectable()
export class GetVehicleUseCase {
  constructor(
    @Inject('VehicleRepositoryInterface')
    private readonly vehicleRepo: VehicleRepositoryInterface,
    @Inject('CacheServiceInterface')
    private readonly cache: CacheServiceInterface,
  ) {}

  async execute(input: GetVehicleInput) {
    const cacheKey = `vehicles:detail:${input.id}`;
    const cached = await this.cache.get<any>(cacheKey);
    if (cached) {
      return Result.ok(cached);
    }

    const vehicle = await this.vehicleRepo.findById(input.id);
    if (!vehicle) {
      return Result.fail(new VehicleNotFoundError(input.id));
    }

    const serialized = this.serializeVehicle(vehicle);
    await this.cache.set(cacheKey, serialized);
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
