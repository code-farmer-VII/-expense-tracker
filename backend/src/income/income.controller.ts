import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { IncomeService } from './income.service';
import { CreateIncomeDto } from './dto/create-income.dto';
import { UpdateIncomeDto } from './dto/update-income.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';

@ApiTags('Incomes')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/income')
export class IncomeController {
  constructor(private readonly incomeService: IncomeService) {}

  @ApiOperation({ summary: 'List all incomes with optional keyword search and category/date filtering' })
  @ApiResponse({ status: 200, description: 'Filtered income list successfully retrieved.' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Filter by title or memo' })
  @ApiQuery({ name: 'category', required: false, type: String, description: 'Filter by category name' })
  @ApiQuery({ name: 'startDate', required: false, type: String, description: 'Include dates gte YYYY-MM-DD' })
  @ApiQuery({ name: 'endDate', required: false, type: String, description: 'Include dates lte YYYY-MM-DD' })
  @Get()
  async getIncomes(
    @CurrentUser('id') userId: string,
    @Query('search') search?: string,
    @Query('category') category?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return await this.incomeService.findAll(userId, { search, category, startDate, endDate });
  }

  @ApiOperation({ summary: 'Retrieve specific income record' })
  @ApiResponse({ status: 200, description: 'Income record details.' })
  @ApiResponse({ status: 404, description: 'Income not found.' })
  @Get(':id')
  async getIncomeById(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return await this.incomeService.findOne(id, userId);
  }

  @ApiOperation({ summary: 'Record a new income entry' })
  @ApiResponse({ status: 201, description: 'Income successfully registered.' })
  @ApiResponse({ status: 400, description: 'Invalid input body.' })
  @Post()
  async createIncome(@CurrentUser('id') userId: string, @Body() dto: CreateIncomeDto) {
    return await this.incomeService.create(userId, dto);
  }

  @ApiOperation({ summary: 'Modify an existing income entry' })
  @ApiResponse({ status: 200, description: 'Income entry updated.' })
  @ApiResponse({ status: 404, description: 'Income entry not found.' })
  @Patch(':id')
  async updateIncome(
    @CurrentUser('id') userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateIncomeDto,
  ) {
    return await this.incomeService.update(id, userId, dto);
  }

  @ApiOperation({ summary: 'Delete an income entry' })
  @ApiResponse({ status: 200, description: 'Income entry deleted.' })
  @ApiResponse({ status: 404, description: 'Income entry not found.' })
  @Delete(':id')
  async deleteIncome(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return await this.incomeService.remove(id, userId);
  }
}
