import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';

@Injectable()
export class ExpenseService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(
    userId: string,
    filters: {
      search?: string;
      category?: string;
      startDate?: string;
      endDate?: string;
      sortBy?: string;
      sortOrder?: string;
    } = {},
  ) {
    const { search, category, startDate, endDate, sortBy = 'date', sortOrder = 'desc' } = filters;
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

    // Determine ordering
    let orderBy: any = { date: 'desc' };
    const direction = sortOrder.toLowerCase() === 'asc' ? 'asc' : 'desc';

    if (sortBy === 'amount') {
      orderBy = { amount: direction };
    } else if (sortBy === 'title') {
      orderBy = { title: direction };
    } else {
      orderBy = { date: direction };
    }

    return await this.prisma.expense.findMany({
      where,
      orderBy,
    });
  }

  async findOne(id: string, userId: string) {
    const expense = await this.prisma.expense.findFirst({
      where: { id, userId },
    });
    if (!expense) {
      throw new NotFoundException('Expense record not found.');
    }
    return expense;
  }

  async create(userId: string, dto: CreateExpenseDto) {
    return await this.prisma.expense.create({
      data: {
        ...dto,
        userId,
      },
    });
  }

  async update(id: string, userId: string, dto: UpdateExpenseDto) {
    await this.findOne(id, userId); // Throws NotFoundException if it doesn't exist

    return await this.prisma.expense.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId); // Throws NotFoundException if it doesn't exist

    await this.prisma.expense.delete({
      where: { id },
    });
    return { success: true, message: 'Expense entry successfully deleted.' };
  }
}
