import { IsNotEmpty, IsInt, IsString, Min } from 'class-validator';

export class CreateVehicleDto {
  @IsString()
  @IsNotEmpty()
  licensePlate: string;

  @IsString()
  @IsNotEmpty()
  chassis: string;

  @IsString()
  @IsNotEmpty()
  renavam: string;

  @IsInt()
  @Min(1886)
  @IsNotEmpty()
  year: number;

  @IsString()
  @IsNotEmpty()
  modelId: string;
}
