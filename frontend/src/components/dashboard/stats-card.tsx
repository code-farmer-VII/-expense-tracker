'use client';

import React from 'react';
import { ArrowUpRight, ArrowDownRight, DollarSign, Wallet, TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  type: 'balance' | 'income' | 'expense' | 'total-income' | 'total-expense';
  description: string;
}

export default function StatsCard({ title, value, type, description }: StatsCardProps) {
  const isNegative = type === 'balance' && value < 0;
  const isZero = value === 0;

  const getColors = () => {
    switch (type) {
      case 'income':
      case 'total-income':
        return {
          bg: 'bg-emerald-500/10 dark:bg-emerald-500/5',
          border: 'border-emerald-250/20 dark:border-emerald-800/30',
          text: 'text-emerald-600 dark:text-emerald-400',
          iconBg: 'bg-emerald-100 dark:bg-emerald-950/60',
          iconText: 'text-emerald-600 dark:text-emerald-400',
        };
      case 'expense':
      case 'total-expense':
        return {
          bg: 'bg-rose-500/10 dark:bg-rose-500/5',
          border: 'border-rose-250/20 dark:border-rose-800/30',
          text: 'text-rose-600 dark:text-rose-450',
          iconBg: 'bg-rose-100 dark:bg-rose-950/60',
          iconText: 'text-rose-600 dark:text-rose-400',
        };
      case 'balance':
      default:
        return {
          bg: 'bg-indigo-500/10 dark:bg-indigo-500/5',
          border: 'border-indigo-250/20 dark:border-indigo-800/30',
          text: isNegative ? 'text-rose-600 dark:text-rose-450' : 'text-slate-805 dark:text-slate-100',
          iconBg: 'bg-indigo-100 dark:bg-indigo-950/60',
          iconText: 'text-indigo-650 dark:text-indigo-400',
        };
    }
  };

  const colors = getColors();

  const getIcon = () => {
    switch (type) {
      case 'income':
      case 'total-income':
        return <TrendingUp className="h-4.5 w-4.5" />;
      case 'expense':
      case 'total-expense':
        return <TrendingDown className="h-4.5 w-4.5" />;
      case 'balance':
      default:
        return <Wallet className="h-4.5 w-4.5" />;
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between h-28 relative overflow-hidden group">
      {/* Background glow design */}
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full -mr-8 -mt-8 opacity-20 pointer-events-none blur-xl transition-all duration-500 group-hover:scale-110 ${colors.bg}`} />
      
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block">
            {title}
          </span>
          <h4 className={`text-xl font-bold font-mono tracking-tight mt-1.5 ${colors.text}`}>
            ${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h4>
        </div>
        <div className={`p-2 rounded-lg ${colors.iconBg} ${colors.iconText} shadow-sm`}>
          {getIcon()}
        </div>
      </div>

      <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 font-medium">
        <span>{description}</span>
        
        {type === 'balance' && (
          <div className={`px-2 py-0.5 rounded font-bold ${isNegative ? 'bg-rose-500/10 text-rose-500' : isZero ? 'bg-slate-100 text-slate-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
            {isNegative ? 'Deficit' : isZero ? 'Neutral' : 'Surplus'}
          </div>
        )}
        {(type === 'income' || type === 'total-income') && (
          <div className="flex items-center gap-0.5 text-emerald-500 font-bold">
            <ArrowUpRight className="h-3 w-3" />
            Inflow
          </div>
        )}
        {(type === 'expense' || type === 'total-expense') && (
          <div className="flex items-center gap-0.5 text-rose-550 font-bold">
            <ArrowDownRight className="h-3 w-3" />
            Outflow
          </div>
        )}
      </div>
    </div>
  );
}
