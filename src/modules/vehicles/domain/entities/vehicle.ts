import { LicensePlate } from '../value-objects/license-plate.vo';

export class Vehicle {
  constructor(
    public readonly id: string,
    public readonly licensePlate: LicensePlate,
    public readonly chassis: string,
    public readonly renavam: string,
    public readonly year: number,
    public readonly modelId: string,
    public readonly createdBy: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}
}
