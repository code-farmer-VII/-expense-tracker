import { Controller, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Dashboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @ApiOperation({ summary: 'Retrieve high-level dashboard aggregated data' })
  @ApiResponse({ status: 200, description: 'Dashboard overview successfully compiled.' })
  @Get('overview')
  async getOverview(@CurrentUser('id') userId: string) {
    return await this.dashboardService.getOverview(userId);
  }
}
