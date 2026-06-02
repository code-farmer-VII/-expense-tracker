import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getOverview(userId: string) {
    const incomes = await this.prisma.income.findMany({ where: { userId } });
    const expenses = await this.prisma.expense.findMany({ where: { userId } });

    const totalIncome = incomes.reduce((s, x) => s + x.amount, 0);
    const totalExpense = expenses.reduce((s, x) => s + x.amount, 0);
    const currentBalance = totalIncome - totalExpense;

    return {
      totalIncome,
      totalExpense,
      currentBalance,
      recentIncomes: incomes.slice(0, 5),
      recentExpenses: expenses.slice(0, 5),
    };
  }
}
