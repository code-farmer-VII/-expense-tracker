import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';

@ApiTags('Expenses')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/expenses')
export class ExpenseController {
  constructor(private readonly expenseService: ExpenseService) {}

  @ApiOperation({ summary: 'List all expenses with full sorting, search, category, and date range filters' })
  @ApiResponse({ status: 200, description: 'Filtered expenses list successfully retrieved.' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Filter by keyword match' })
  @ApiQuery({ name: 'category', required: false, type: String, description: 'Filter by category name' })
  @ApiQuery({ name: 'startDate', required: false, type: String, description: 'Include dates gte YYYY-MM-DD' })
  @ApiQuery({ name: 'endDate', required: false, type: String, description: 'Include dates lte YYYY-MM-DD' })
  @ApiQuery({ name: 'sortBy', required: false, type: String, enum: ['date', 'amount', 'title'], description: 'Sort by field' })
  @ApiQuery({ name: 'sortOrder', required: false, type: String, enum: ['asc', 'desc'], description: 'Sorting order' })
  @Get()
  async getExpenses(
    @CurrentUser('id') userId: string,
    @Query('search') search?: string,
    @Query('category') category?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder?: string,
  ) {
    return await this.expenseService.findAll(userId, {
      search,
      category,
      startDate,
      endDate,
      sortBy,
      sortOrder,
    });
  }

  @ApiOperation({ summary: 'Retrieve specific expense record details' })
  @ApiResponse({ status: 200, description: 'Expense record details.' })
  @ApiResponse({ status: 404, description: 'Expense not found.' })
  @Get(':id')
  async getExpenseById(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return await this.expenseService.findOne(id, userId);
  }

  @ApiOperation({ summary: 'Record a new expense entry' })
  @ApiResponse({ status: 201, description: 'Expense successfully registered.' })
  @ApiResponse({ status: 400, description: 'Invalid input payload.' })
  @Post()
  async createExpense(@CurrentUser('id') userId: string, @Body() dto: CreateExpenseDto) {
    return await this.expenseService.create(userId, dto);
  }

  @ApiOperation({ summary: 'Modify an existing expense record' })
  @ApiResponse({ status: 200, description: 'Expense updated.' })
  @ApiResponse({ status: 404, description: 'Expense not found.' })
  @Patch(':id')
  async updateExpense(
    @CurrentUser('id') userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateExpenseDto,
  ) {
    return await this.expenseService.update(id, userId, dto);
  }

  @ApiOperation({ summary: 'Delete an expense record' })
  @ApiResponse({ status: 200, description: 'Expense record deleted.' })
  @ApiResponse({ status: 404, description: 'Expense record not found.' })
  @Delete(':id')
  async deleteExpense(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return await this.expenseService.remove(id, userId);
  }
}
