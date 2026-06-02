import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateExpenseDto {
  @ApiPropertyOptional({ description: 'Expense transaction title', example: 'Office rental' })
  @IsString()
  @IsNotEmpty({ message: 'Title cannot be empty.' })
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ description: 'Amount (USD)', example: 1600.00 })
  @IsNumber({}, { message: 'Amount must be a number.' })
  @Min(0.01, { message: 'Amount must be greater than zero.' })
  @IsOptional()
  amount?: number;

  @ApiPropertyOptional({ description: 'Expense Category', example: 'Rent' })
  @IsString()
  @IsNotEmpty({ message: 'Category cannot be empty.' })
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({ description: 'Memo or comments', example: 'Leasing fee' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ description: 'Transaction Date (YYYY-MM-DD)', example: '2026-06-01' })
  @IsString()
  @IsNotEmpty({ message: 'Date cannot be empty.' })
  @IsOptional()
  date?: string;
}
