import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateIncomeDto {
  @ApiProperty({ description: 'Income transaction title', example: 'Monthly Salary' })
  @IsString()
  @IsNotEmpty({ message: 'Title is required.' })
  title: string;

  @ApiProperty({ description: 'Amount (USD)', example: 4500.00 })
  @IsNumber({}, { message: 'Amount must be a number.' })
  @Min(0.01, { message: 'Amount must be greater than zero.' })
  amount: number;

  @ApiProperty({ description: 'Income Category', example: 'Salary' })
  @IsString()
  @IsNotEmpty({ message: 'Category is required.' })
  category: string;

  @ApiPropertyOptional({ description: 'Memo or comments', example: 'Standard monthly wire' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Transaction Date (YYYY-MM-DD)', example: '2026-06-01' })
  @IsString()
  @IsNotEmpty({ message: 'Date is required.' })
  date: string;
}
