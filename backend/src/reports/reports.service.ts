import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary(userId: string) {
    const incomes = await this.prisma.income.findMany({ where: { userId } });
    const expenses = await this.prisma.expense.findMany({ where: { userId } });

    const totalIncome = incomes.reduce((s, x) => s + x.amount, 0);
    const totalExpense = expenses.reduce((s, x) => s + x.amount, 0);
    const currentBalance = totalIncome - totalExpense;

    const now = new Date();
    const currentYearStr = String(now.getFullYear());
    const currentMonthStr = String(now.getMonth() + 1).padStart(2, '0');
    const currentMonthKey = `${currentYearStr}-${currentMonthStr}`;

    const currentMonthIncomes = incomes.filter(x => x.date.substring(0, 7) === currentMonthKey);
    const currentMonthExpenses = expenses.filter(x => x.date.substring(0, 7) === currentMonthKey);

    const monthlyIncome = currentMonthIncomes.reduce((s, x) => s + x.amount, 0);
    const monthlyExpense = currentMonthExpenses.reduce((s, x) => s + x.amount, 0);

    return {
      totalIncome,
      totalExpense,
      currentBalance,
      monthlyIncome,
      monthlyExpense,
    };
  }

  async getMonthlyTrend(userId: string) {
    const incomes = await this.prisma.income.findMany({ where: { userId } });
    const expenses = await this.prisma.expense.findMany({ where: { userId } });

    const now = new Date();
    const monthlyTrend = [];

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const yearStr = d.getFullYear();
      const monthNo = String(d.getMonth() + 1).padStart(2, '0');
      const monthKey = `${yearStr}-${monthNo}`;
      
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const label = `${monthNames[d.getMonth()]} ${String(d.getFullYear()).substring(2)}`;

      const incSum = incomes
        .filter(x => x.date.substring(0, 7) === monthKey)
        .reduce((s, x) => s + x.amount, 0);
      const expSum = expenses
        .filter(x => x.date.substring(0, 7) === monthKey)
        .reduce((s, x) => s + x.amount, 0);

      monthlyTrend.push({
        month: label,
        income: parseFloat(incSum.toFixed(2)),
        expense: parseFloat(expSum.toFixed(2)),
      });
    }

    return monthlyTrend;
  }

  async getCategoriesBreakdown(userId: string) {
    const incomes = await this.prisma.income.findMany({ where: { userId } });
    const expenses = await this.prisma.expense.findMany({ where: { userId } });

    // Group Income
    const incByCat: Record<string, number> = {};
    let totalInc = 0;
    incomes.forEach(inc => {
      incByCat[inc.category] = (incByCat[inc.category] || 0) + inc.amount;
      totalInc += inc.amount;
    });

    const incomeCategories = Object.keys(incByCat).map(cat => ({
      category: cat,
      amount: parseFloat(incByCat[cat].toFixed(2)),
      percentage: totalInc === 0 ? 0 : parseFloat(((incByCat[cat] / totalInc) * 100).toFixed(1)),
    })).sort((a, b) => b.amount - a.amount);

    // Group Expenses
    const expByCat: Record<string, number> = {};
    let totalExp = 0;
    expenses.forEach(exp => {
      expByCat[exp.category] = (expByCat[exp.category] || 0) + exp.amount;
      totalExp += exp.amount;
    });

    const expenseCategories = Object.keys(expByCat).map(cat => ({
      category: cat,
      amount: parseFloat(expByCat[cat].toFixed(2)),
      percentage: totalExp === 0 ? 0 : parseFloat(((expByCat[cat] / totalExp) * 100).toFixed(1)),
    })).sort((a, b) => b.amount - a.amount);

    return {
      incomeCategories,
      expenseCategories,
    };
  }
}
