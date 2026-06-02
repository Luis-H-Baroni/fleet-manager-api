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
import { CurrentUser } from '../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../shared/application/interfaces/authenticated-user.interface';
import { CreateModelUseCase } from '../application/use-cases/create-model.use-case';
import { ListModelsUseCase } from '../application/use-cases/list-models.use-case';
import { GetModelUseCase } from '../application/use-cases/get-model.use-case';
import { UpdateModelUseCase } from '../application/use-cases/update-model.use-case';
import { DeleteModelUseCase } from '../application/use-cases/delete-model.use-case';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';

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
  create(@Body() dto: CreateModelDto, @CurrentUser() user: AuthenticatedUser) {
    return this.createModel.execute({
      ...dto,
      createdBy: user.id,
    });
  }

  @Get()
  findAll() {
    return this.listModels.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getModel.execute({ id });
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateModelDto) {
    return this.updateModel.execute({ id, ...dto });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteModel.execute({ id });
  }
}
