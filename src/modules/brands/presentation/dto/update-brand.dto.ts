import { IsOptional, IsString, IsNotEmpty } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateBrandDto {
  @ApiPropertyOptional({ description: 'Brand name', example: 'Toyota' })
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  name?: string;
}
