import { IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class UpdateBrandDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  name?: string;
}
