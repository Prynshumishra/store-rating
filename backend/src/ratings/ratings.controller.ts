import { Body, Controller, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { RatingsService } from './ratings.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';

@Controller('ratings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RatingsController {
  constructor(private service: RatingsService) {}

  @Post()
  @Roles(Role.USER)
  create(@Request() req: any, @Body() dto: CreateRatingDto) {
    return this.service.create(req.user.id, dto);
  }

  @Patch(':id')
  @Roles(Role.USER)
  update(@Param('id') id: string, @Request() req: any, @Body() dto: UpdateRatingDto) {
    return this.service.update(id, req.user.id, dto);
  }
}
