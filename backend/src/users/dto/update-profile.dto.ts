import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProfileDto {
  @ApiPropertyOptional({ description: 'Display name', example: 'Temesgen Gonfa' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'Email address', example: 'new-email@company.com' })
  @IsEmail({}, { message: 'Please enter a valid email address.' })
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({ description: 'New password', example: 'securePassword123' })
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters long.' })
  @IsOptional()
  password?: string;
}
