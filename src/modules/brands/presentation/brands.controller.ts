import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { CurrentUser } from '../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../shared/application/interfaces/authenticated-user.interface';
import { CreateBrandUseCase } from '../application/use-cases/create-brand.use-case';
import { ListBrandsUseCase } from '../application/use-cases/list-brands.use-case';
import { GetBrandUseCase } from '../application/use-cases/get-brand.use-case';
import { UpdateBrandUseCase } from '../application/use-cases/update-brand.use-case';
import { DeleteBrandUseCase } from '../application/use-cases/delete-brand.use-case';
import { ListBrandModelsUseCase } from '../application/use-cases/list-brand-models.use-case';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';

@ApiTags('Brands')
@ApiBearerAuth()
@Controller('brands')
export class BrandsController {
  constructor(
    private readonly createBrand: CreateBrandUseCase,
    private readonly listBrands: ListBrandsUseCase,
    private readonly getBrand: GetBrandUseCase,
    private readonly updateBrand: UpdateBrandUseCase,
    private readonly deleteBrand: DeleteBrandUseCase,
    private readonly listBrandModels: ListBrandModelsUseCase,
  ) {}

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Create a new brand' })
  create(@Body() dto: CreateBrandDto, @CurrentUser() user: AuthenticatedUser) {
    return this.createBrand.execute({ ...dto, createdBy: user.id });
  }

  @Get()
  @ApiOperation({ summary: 'List all brands' })
  findAll() {
    return this.listBrands.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a brand by ID' })
  @ApiParam({ name: 'id', description: 'Brand ID' })
  findOne(@Param('id') id: string) {
    return this.getBrand.execute({ id });
  }

  @Get(':id/models')
  @ApiOperation({ summary: 'List all models for a brand' })
  @ApiParam({ name: 'id', description: 'Brand ID' })
  findModels(@Param('id') id: string) {
    return this.listBrandModels.execute({ brandId: id });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a brand' })
  @ApiParam({ name: 'id', description: 'Brand ID' })
  update(@Param('id') id: string, @Body() dto: UpdateBrandDto) {
    return this.updateBrand.execute({ id, ...dto });
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a brand' })
  @ApiParam({ name: 'id', description: 'Brand ID' })
  remove(@Param('id') id: string) {
    return this.deleteBrand.execute({ id });
  }
}
