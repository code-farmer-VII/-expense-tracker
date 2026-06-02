'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Plus, Bell } from 'lucide-react';
import UserMenu from './user-menu';

interface NavbarProps {
  onToggleMobileMenu: () => void;
}

export default function Navbar({ onToggleMobileMenu }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();

  // Get current view title
  const getTitle = () => {
    if (pathname === '/dashboard') return 'Dashboard Overview';
    if (pathname.startsWith('/income/create')) return 'Add Income Transaction';
    if (pathname.startsWith('/income/')) return 'Modify Income Stream';
    if (pathname.startsWith('/income')) return 'Income Ledger';
    if (pathname.startsWith('/expenses/create')) return 'Add Expense Record';
    if (pathname.startsWith('/expenses/')) return 'Modify Expense Entry';
    if (pathname.startsWith('/expenses')) return 'Expense Ledger';
    if (pathname.startsWith('/reports')) return 'Analytics Statement';
    if (pathname.startsWith('/profile')) return 'Authorized Access Profile';
    if (pathname.startsWith('/settings')) return 'System Settings';
    return 'Finance Hub';
  };

  const getSubtitle = () => {
    if (pathname === '/dashboard') return 'Comprehensive snapshot of earnings, bills, category visual stats, and monthly targets.';
    if (pathname.startsWith('/income/create')) return 'Specify incoming funds details to expand the dashboard stats.';
    if (pathname.startsWith('/income/')) return 'Correct timestamps, categorization or amounts of the active income asset.';
    if (pathname.startsWith('/income')) return 'Detailed database search, category breakdown review, and logs of historic incomes.';
    if (pathname.startsWith('/expenses/create')) return 'Record bills, payments, entertainment or dining items directly.';
    if (pathname.startsWith('/expenses/')) return 'Correct values, accounts categories or descriptions of this expense.';
    if (pathname.startsWith('/expenses')) return 'Full ledger sorting, budget category checks, dates matching, and item updates.';
    if (pathname.startsWith('/reports')) return 'Export records to local ledger spreadsheets or print printable statements.';
    if (pathname.startsWith('/profile')) return 'Change password criteria, update active name context, or modify email.';
    if (pathname.startsWith('/settings')) return 'Adjust configuration parameters and defaults.';
    return '';
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5 mb-6 print:hidden">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {getTitle()}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium max-w-md mt-0.5">
          {getSubtitle()}
        </p>
      </div>

      <div className="flex items-center gap-3.5 ml-auto md:ml-0">
        {/* Quick action: Add Income */}
        {(pathname === '/dashboard' || pathname.startsWith('/income')) && (
          <button
            onClick={() => router.push('/income/create')}
            className="flex items-center gap-1.5 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition-all shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Add Income
          </button>
        )}

        {/* Quick action: Add Expense */}
        {(pathname === '/dashboard' || pathname.startsWith('/expenses')) && (
          <button
            onClick={() => router.push('/expenses/create')}
            className="flex items-center gap-1.5 py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-all shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Add Expense
          </button>
        )}

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-850 hidden md:block" />

        {/* Notification bell */}
        <button className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-350 transition-colors hidden md:block">
          <Bell className="h-4 w-4" />
        </button>

        <UserMenu />
      </div>
    </div>
  );
}
