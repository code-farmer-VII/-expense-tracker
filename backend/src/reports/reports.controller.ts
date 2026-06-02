import { Controller, Get, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @ApiOperation({ summary: 'Retrieve comprehensive financial metrics overview' })
  @ApiResponse({ status: 200, description: 'Financial summary data.' })
  @Get('summary')
  async getSummary(@CurrentUser('id') userId: string) {
    return await this.reportsService.getSummary(userId);
  }

  @ApiOperation({ summary: 'Retrieve historical monthly earnings/spending trend lines' })
  @ApiResponse({ status: 200, description: 'Monthly trend lines for the last 6 months.' })
  @Get('monthly')
  async getMonthlyTrend(@CurrentUser('id') userId: string) {
    return await this.reportsService.getMonthlyTrend(userId);
  }

  @ApiOperation({ summary: 'Retrieve breakdown analytics categorized by ledger types' })
  @ApiResponse({ status: 200, description: 'Category breakdown analysis.' })
  @Get('categories')
  async getCategoriesBreakdown(@CurrentUser('id') userId: string) {
    return await this.reportsService.getCategoriesBreakdown(userId);
  }
}
