import { Controller, Get, Param, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DashboardController {
  constructor(private service: DashboardService) {}

  @Get('admin')
  @Roles(Role.ADMIN)
  adminStats() {
    return this.service.getAdminStats();
  }

  @Get('store-owner')
  @Roles(Role.STORE_OWNER)
  storeOwnerDashboard(@Request() req: any) {
    return this.service.getStoreOwnerDashboard(req.user.id);
  }

  @Get('store-owner/:ownerId')
  @Roles(Role.ADMIN)
  storeOwnerStats(@Param('ownerId') ownerId: string) {
    return this.service.getStoreOwnerDashboard(ownerId);
  }
}
