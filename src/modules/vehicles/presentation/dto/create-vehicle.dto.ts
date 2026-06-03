import { IsNotEmpty, IsInt, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateVehicleDto {
  @ApiProperty({ description: 'Vehicle license plate', example: 'ABC-1234' })
  @IsString()
  @IsNotEmpty()
  licensePlate: string;

  @ApiProperty({
    description: 'Vehicle chassis number',
    example: '9BWZZZ377VT004252',
  })
  @IsString()
  @IsNotEmpty()
  chassis: string;

  @ApiProperty({ description: 'Vehicle RENAVAM', example: '12345678901' })
  @IsString()
  @IsNotEmpty()
  renavam: string;

  @ApiProperty({
    description: 'Vehicle manufacturing year',
    example: 2024,
    minimum: 1886,
  })
  @IsInt()
  @Min(1886)
  @IsNotEmpty()
  year: number;

  @ApiProperty({ description: 'Model ID', example: 'uuid-model-id' })
  @IsString()
  @IsNotEmpty()
  modelId: string;
}
