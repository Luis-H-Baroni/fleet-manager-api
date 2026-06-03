import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateModelDto {
  @ApiProperty({ description: 'Model name', example: 'Corolla' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ description: 'Brand ID', example: 'uuid-brand-id' })
  @IsString()
  @IsOptional()
  brandId?: string;
}
