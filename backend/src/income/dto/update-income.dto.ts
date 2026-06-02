import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateIncomeDto {
  @ApiPropertyOptional({ description: 'Income transaction title', example: 'Part-time payment' })
  @IsString()
  @IsNotEmpty({ message: 'Title cannot be empty.' })
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ description: 'Amount (USD)', example: 150.00 })
  @IsNumber({}, { message: 'Amount must be a number.' })
  @Min(0.01, { message: 'Amount must be greater than zero.' })
  @IsOptional()
  amount?: number;

  @ApiPropertyOptional({ description: 'Income Category', example: 'Freelance' })
  @IsString()
  @IsNotEmpty({ message: 'Category cannot be empty.' })
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({ description: 'Memo or comments', example: 'Logo design contract' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ description: 'Transaction Date (YYYY-MM-DD)', example: '2026-06-02' })
  @IsString()
  @IsNotEmpty({ message: 'Date cannot be empty.' })
  @IsOptional()
  date?: string;
}
