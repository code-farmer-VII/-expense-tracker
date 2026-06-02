'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, ArrowDownRight, ArrowRight, Calendar, Tag } from 'lucide-react';
import { Income, Expense } from '@/types';

interface SummaryCardProps {
  recentIncomes: Income[];
  recentExpenses: Expense[];
}

export default function SummaryCard({ recentIncomes, recentExpenses }: SummaryCardProps) {
  const router = useRouter();

  // Merge, type-decorate, and sort activities chronologically (descending)
  const activities = React.useMemo(() => {
    const incomesWithTag = recentIncomes.map((inc) => ({ ...inc, activityType: 'income' as const }));
    const expensesWithTag = recentExpenses.map((exp) => ({ ...exp, activityType: 'expense' as const }));
    
    return [...incomesWithTag, ...expensesWithTag]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5); // Show latest 5 items on dashboard overview
  }, [recentIncomes, recentExpenses]);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-xl p-5 shadow-sm flex flex-col justify-between h-[320px] transition-colors duration-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-slate-805 dark:text-slate-100 text-sm">Recent Activity</h3>
        <button
          onClick={() => router.push('/expenses')}
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-0.5"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {activities.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-400 text-xs">
            No transactions found. Add some to get started!
          </div>
        ) : (
          activities.map((item) => {
            const isIncome = item.activityType === 'income';
            
            return (
              <div
                key={`${item.activityType}-${item.id}`}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm ${
                      isIncome
                        ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isIncome ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  </div>
                  
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-850 dark:text-slate-150 truncate leading-none">
                      {item.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                      <span className="flex items-center gap-0.5">
                        <Tag className="h-2.5 w-2.5" />
                        {item.category}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <Calendar className="h-2.5 w-2.5" />
                        {item.date}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right flex-shrink-0 pl-2">
                  <span
                    className={`text-xs font-bold font-mono ${
                      isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-650 dark:text-rose-450'
                    }`}
                  >
                    {isIncome ? '+' : '-'}${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
