export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Excluded from client responses for security
  createdAt: string;
}

export interface Income {
  id: string;
  title: string;
  amount: number;
  category: string;
  description?: string | null;
  date: string;
  userId: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  description?: string | null;
  date: string;
  userId: string;
  createdAt: string;
}

export interface AuthResponse {
  user: Omit<User, 'password'>;
  token: string;
  refreshToken?: string;
}

export interface DashboardSummary {
  totalIncome: number;
  totalExpense: number;
  currentBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
}

export interface MonthlyTrendItem {
  month: string; // e.g., "Jan", "Feb", "2026-05"
  income: number;
  expense: number;
}

export interface CategoryBreakdownItem {
  category: string;
  amount: number;
  percentage: number;
  color?: string;
}

export interface ReportsSummary {
  summary: DashboardSummary;
  monthlyTrend: MonthlyTrendItem[];
  incomeCategories: CategoryBreakdownItem[];
  expenseCategories: CategoryBreakdownItem[];
}

export type ExpenseCategory =
  | 'Food'
  | 'Transport'
  | 'Shopping'
  | 'Entertainment'
  | 'Education'
  | 'Health'
  | 'Bills'
  | 'Rent'
  | 'Other';

export type IncomeCategory =
  | 'Salary'
  | 'Freelance'
  | 'Business'
  | 'Investment'
  | 'Gift'
  | 'Other';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Education',
  'Health',
  'Bills',
  'Rent',
  'Other',
];

export const INCOME_CATEGORIES: IncomeCategory[] = [
  'Salary',
  'Freelance',
  'Business',
  'Investment',
  'Gift',
  'Other',
];

export const CATEGORY_COLORS: Record<string, string> = {
  // Expense
  Food: '#f59e0b',          // Amber
  Transport: '#3b82f6',     // Blue
  Shopping: '#ec4899',      // Pink
  Entertainment: '#8b5cf6', // Violet
  Education: '#06b6d4',     // Cyan
  Health: '#10b981',        // Emerald
  Bills: '#ef4444',         // Red
  Rent: '#6366f1',          // Indigo
  Other: '#6b7280',         // Gray
  // Income
  Salary: '#10b981',        // Emerald
  Freelance: '#06b6d4',     // Cyan
  Business: '#3b82f6',      // Blue
  Investment: '#8b5cf6',    // Violet
  Gift: '#ec4899',          // Pink
};
