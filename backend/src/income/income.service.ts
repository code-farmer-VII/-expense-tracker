import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIncomeDto } from './dto/create-income.dto';
import { UpdateIncomeDto } from './dto/update-income.dto';

@Injectable()
export class IncomeService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(
    userId: string,
    filters: { search?: string; category?: string; startDate?: string; endDate?: string } = {},
  ) {
    const { search, category, startDate, endDate } = filters;
    const where: any = { userId };

    if (category) {
      where.category = category;
    }

    if (startDate || endDate) {
      where.date = {};
      if (startDate) {
        where.date.gte = startDate;
      }
      if (endDate) {
        where.date.lte = endDate;
      }
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    return await this.prisma.income.findMany({
      where,
      orderBy: { date: 'desc' },
    });
  }

  async findOne(id: string, userId: string) {
    const income = await this.prisma.income.findFirst({
      where: { id, userId },
    });
    if (!income) {
      throw new NotFoundException('Income record not found.');
    }
    return income;
  }

  async create(userId: string, dto: CreateIncomeDto) {
    return await this.prisma.income.create({
      data: {
        ...dto,
        userId,
      },
    });
  }

  async update(id: string, userId: string, dto: UpdateIncomeDto) {
    await this.findOne(id, userId); // Throws NotFoundException if it doesn't exist

    return await this.prisma.income.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId); // Throws NotFoundException if it doesn't exist

    await this.prisma.income.delete({
      where: { id },
    });
    return { success: true, message: 'Income entry successfully deleted.' };
  }
}
