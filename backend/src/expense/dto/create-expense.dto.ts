import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateExpenseDto {
  @ApiProperty({ description: 'Expense transaction title', example: 'Organic groceries' })
  @IsString()
  @IsNotEmpty({ message: 'Title is required.' })
  title: string;

  @ApiProperty({ description: 'Amount (USD)', example: 45.90 })
  @IsNumber({}, { message: 'Amount must be a number.' })
  @Min(0.01, { message: 'Amount must be greater than zero.' })
  amount: number;

  @ApiProperty({ description: 'Expense Category', example: 'Food' })
  @IsString()
  @IsNotEmpty({ message: 'Category is required.' })
  category: string;

  @ApiPropertyOptional({ description: 'Memo or comments', example: 'Trader Joes replenishment' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Transaction Date (YYYY-MM-DD)', example: '2026-06-01' })
  @IsString()
  @IsNotEmpty({ message: 'Date is required.' })
  date: string;
}
