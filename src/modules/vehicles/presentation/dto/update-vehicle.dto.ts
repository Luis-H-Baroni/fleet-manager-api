import { IsOptional, IsString, IsInt, Min } from 'class-validator';

export class UpdateVehicleDto {
  @IsString()
  @IsOptional()
  licensePlate?: string;

  @IsString()
  @IsOptional()
  chassis?: string;

  @IsString()
  @IsOptional()
  renavam?: string;

  @IsInt()
  @Min(1886)
  @IsOptional()
  year?: number;

  @IsString()
  @IsOptional()
  modelId?: string;
}
