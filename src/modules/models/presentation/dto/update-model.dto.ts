import { IsOptional, IsString, IsNotEmpty } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateModelDto {
  @ApiPropertyOptional({ description: 'Model name', example: 'Corolla' })
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'Brand ID', example: 'uuid-brand-id' })
  @IsString()
  @IsOptional()
  brandId?: string;
}
