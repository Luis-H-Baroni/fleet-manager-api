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
import { CreateModelUseCase } from '../application/use-cases/create-model.use-case';
import { ListModelsUseCase } from '../application/use-cases/list-models.use-case';
import { GetModelUseCase } from '../application/use-cases/get-model.use-case';
import { UpdateModelUseCase } from '../application/use-cases/update-model.use-case';
import { DeleteModelUseCase } from '../application/use-cases/delete-model.use-case';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';

@ApiTags('Models')
@ApiBearerAuth()
@Controller('models')
export class ModelsController {
  constructor(
    private readonly createModel: CreateModelUseCase,
    private readonly listModels: ListModelsUseCase,
    private readonly getModel: GetModelUseCase,
    private readonly updateModel: UpdateModelUseCase,
    private readonly deleteModel: DeleteModelUseCase,
  ) {}

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Create a new model' })
  create(@Body() dto: CreateModelDto, @CurrentUser() user: AuthenticatedUser) {
    return this.createModel.execute({
      ...dto,
      createdBy: user.id,
    });
  }

  @Get()
  @ApiOperation({ summary: 'List all models' })
  findAll() {
    return this.listModels.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a model by ID' })
  @ApiParam({ name: 'id', description: 'Model ID' })
  findOne(@Param('id') id: string) {
    return this.getModel.execute({ id });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a model' })
  @ApiParam({ name: 'id', description: 'Model ID' })
  update(@Param('id') id: string, @Body() dto: UpdateModelDto) {
    return this.updateModel.execute({ id, ...dto });
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a model' })
  @ApiParam({ name: 'id', description: 'Model ID' })
  remove(@Param('id') id: string) {
    return this.deleteModel.execute({ id });
  }
}
