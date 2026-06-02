'use client';

import React, { useState } from 'react';
import { Menu, X, Wallet, Sun, Moon } from 'lucide-react';
import { useStore } from '@/store';
import Sidebar from './sidebar';

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useStore();

  return (
    <>
      {/* Mobile Top Navbar Header */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 h-16 fixed top-0 left-0 w-full z-20 transition-colors duration-200">
        <div className="flex items-center gap-2">
          <Wallet className="h-5 w-5 text-indigo-650" />
          <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">FinTrack</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-650 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="h-3.5 w-3.5 text-amber-500" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            title="Toggle Menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Slide-out Sidebar Drawer with Backdrop */}
      <div className={`md:hidden fixed inset-0 z-30 transition-all duration-300 ${isOpen ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'}`}>
        {/* Backdrop overlay */}
        <div
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        />

        {/* Sidebar Drawer container */}
        <div
          className={`absolute top-0 left-0 h-screen w-64 shadow-2xl transition-transform duration-300 transform ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* We wrap Sidebar but intercept link clicks to close the drawer */}
          <div className="h-full relative" onClick={() => setIsOpen(false)}>
            <Sidebar />
          </div>
        </div>
      </div>
    </>
  );
}
