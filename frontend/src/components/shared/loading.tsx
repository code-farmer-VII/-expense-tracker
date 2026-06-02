'use client';

import React from 'react';

export default function Loading() {
  return (
    <div className="flex-1 flex flex-col gap-6 animate-pulse w-full">
      {/* Stats row skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="h-28 bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="h-2.5 w-16 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-5 w-24 bg-slate-300 dark:bg-slate-750 rounded" />
            </div>
            <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded mt-3" />
          </div>
        ))}
      </div>

      {/* Charts & summary row skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[320px] bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl p-5" />
        <div className="h-[320px] bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl p-5" />
      </div>

      {/* Table skeleton */}
      <div className="h-[200px] bg-slate-105 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl" />
    </div>
  );
}
