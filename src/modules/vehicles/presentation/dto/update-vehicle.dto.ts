import { IsOptional, IsString, IsInt, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateVehicleDto {
  @ApiPropertyOptional({
    description: 'Vehicle license plate',
    example: 'ABC-1234',
  })
  @IsString()
  @IsOptional()
  licensePlate?: string;

  @ApiPropertyOptional({
    description: 'Vehicle chassis number',
    example: '9BWZZZ377VT004252',
  })
  @IsString()
  @IsOptional()
  chassis?: string;

  @ApiPropertyOptional({
    description: 'Vehicle RENAVAM',
    example: '12345678901',
  })
  @IsString()
  @IsOptional()
  renavam?: string;

  @ApiPropertyOptional({
    description: 'Vehicle manufacturing year',
    example: 2024,
    minimum: 1886,
  })
  @IsInt()
  @Min(1886)
  @IsOptional()
  year?: number;

  @ApiPropertyOptional({ description: 'Model ID', example: 'uuid-model-id' })
  @IsString()
  @IsOptional()
  modelId?: string;
}
