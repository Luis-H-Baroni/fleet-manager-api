import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from '../../domain/entities/vehicle';
import { VehicleRepositoryInterface } from '../../domain/interfaces/vehicle-repository.interface';
import { VehicleOrmEntity } from './vehicle.orm-entity';
import { VehicleMapper } from './vehicle.mapper';

@Injectable()
export class TypeOrmVehicleRepository implements VehicleRepositoryInterface {
  constructor(
    @InjectRepository(VehicleOrmEntity)
    private readonly ormRepo: Repository<VehicleOrmEntity>,
  ) {}

  async save(vehicle: Vehicle): Promise<Vehicle> {
    const orm = VehicleMapper.toOrm(vehicle);
    const saved = await this.ormRepo.save(orm);
    return VehicleMapper.toDomain(saved);
  }

  async findById(id: string): Promise<Vehicle | null> {
    const orm = await this.ormRepo.findOne({ where: { id } });
    return orm ? VehicleMapper.toDomain(orm) : null;
  }

  async findAll(): Promise<Vehicle[]> {
    const orms = await this.ormRepo.find();
    return orms.map((orm) => VehicleMapper.toDomain(orm));
  }

  async delete(id: string): Promise<void> {
    await this.ormRepo.delete(id);
  }

  async existsByLicensePlate(plate: string): Promise<boolean> {
    const count = await this.ormRepo.count({
      where: { license_plate: plate },
    });
    return count > 0;
  }

  async existsByChassis(chassis: string): Promise<boolean> {
    const count = await this.ormRepo.count({
      where: { chassis },
    });
    return count > 0;
  }

  async existsByRenavam(renavam: string): Promise<boolean> {
    const count = await this.ormRepo.count({
      where: { renavam },
    });
    return count > 0;
  }
}
