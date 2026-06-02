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
import { CreateVehicleUseCase } from '../application/use-cases/create-vehicle.use-case';
import { ListVehiclesUseCase } from '../application/use-cases/list-vehicles.use-case';
import { GetVehicleUseCase } from '../application/use-cases/get-vehicle.use-case';
import { UpdateVehicleUseCase } from '../application/use-cases/update-vehicle.use-case';
import { DeleteVehicleUseCase } from '../application/use-cases/delete-vehicle.use-case';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';

@Controller('vehicles')
export class VehiclesController {
  constructor(
    private readonly createVehicle: CreateVehicleUseCase,
    private readonly listVehicles: ListVehiclesUseCase,
    private readonly getVehicle: GetVehicleUseCase,
    private readonly updateVehicle: UpdateVehicleUseCase,
    private readonly deleteVehicle: DeleteVehicleUseCase,
  ) {}

  @Post()
  @HttpCode(201)
  create(
    @Body() dto: CreateVehicleDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.createVehicle.execute({
      ...dto,
      createdBy: user.id,
    });
  }

  @Get()
  findAll() {
    return this.listVehicles.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getVehicle.execute({ id });
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateVehicleDto) {
    return this.updateVehicle.execute({ id, ...dto });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteVehicle.execute({ id });
  }
}
