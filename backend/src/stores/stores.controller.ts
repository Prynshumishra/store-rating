import { Body, Controller, Get, Param, Post, Query, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { StoreFilterDto } from './dto/store-filter.dto';

@Controller('stores')
@UseGuards(JwtAuthGuard, RolesGuard)
export class StoresController {
  constructor(private service: StoresService) {}

  @Post()
  @Roles(Role.ADMIN)
  create(@Body() dto: CreateStoreDto) {
    return this.service.create(dto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.USER, Role.STORE_OWNER)
  findAll(@Query() filter: StoreFilterDto, @Request() req: any) {
    return this.service.findAll(filter, req.user.id);
  }

  @Get(':id')
  @Roles(Role.ADMIN)
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
