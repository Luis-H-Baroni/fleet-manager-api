import { IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class UpdateModelDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  brandId?: string;
}
