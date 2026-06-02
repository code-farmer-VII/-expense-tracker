'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Wallet, 
  LayoutDashboard,
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  User, 
  Settings, 
  LogOut, 
  Sun, 
  Moon 
} from 'lucide-react';
import { useStore } from '@/store';

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout, darkMode, toggleDarkMode } = useStore();

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/income', label: 'Income', icon: TrendingUp },
    { href: '/expenses', label: 'Expenses', icon: TrendingDown },
    { href: '/reports', label: 'Reports', icon: PieChart },
    { href: '/profile', label: 'Profile', icon: User },
    { href: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-6 border-r border-slate-200 dark:border-slate-800 transition-colors duration-200">
      {/* Brand Header */}
      <div className="flex items-center gap-3 mb-6 px-1">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
          <Wallet className="h-4.5 w-4.5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight text-slate-900 dark:text-white leading-none">FinTrack</h1>
          <span className="text-[10px] text-slate-400 dark:text-slate-505 font-mono">Premium SaaS</span>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 font-semibold'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-450 dark:hover:text-slate-100 dark:hover:bg-slate-800/50'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-505'}`} />
              <span className="flex-grow text-left">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Utilities */}
      <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-4">
        {/* Theme Toggle */}
        <div className="flex items-center justify-between px-1">
          <span className="text-xs text-slate-500 dark:text-slate-450 font-medium">Dark Theme</span>
          <button
            onClick={toggleDarkMode}
            className="p-1.5 rounded-lg bg-slate-105 border border-slate-200 hover:bg-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:hover:bg-slate-750 dark:text-slate-300 transition-colors"
            title={darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* User Card */}
        {user && (
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800">
            <div className="overflow-hidden min-w-0 pr-2">
              <p className="text-xs font-semibold text-slate-950 dark:text-slate-100 truncate">{user.name}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate">{user.email}</p>
            </div>
            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all flex-shrink-0"
              title="Logout Account"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
