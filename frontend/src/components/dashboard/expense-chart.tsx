'use client';

import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { CategoryBreakdownItem, CATEGORY_COLORS } from '@/types';

interface ExpenseChartProps {
  data: CategoryBreakdownItem[];
  title: string;
}

export default function ExpenseChart({ data, title }: ExpenseChartProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-xl p-5 shadow-sm h-[320px] flex items-center justify-center">
        <div className="h-6 w-6 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  const totalSum = data.reduce((s, x) => s + x.amount, 0);

  // Formatted data items with colors from system mapping
  const chartData = data.map((item) => ({
    ...item,
    color: CATEGORY_COLORS[item.category] || '#6b7280',
  }));

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-xl p-5 shadow-sm flex flex-col justify-between h-[320px] transition-colors duration-200">
      <div>
        <h3 className="font-bold text-slate-805 dark:text-slate-100 text-sm mb-3">{title}</h3>
      </div>

      {chartData.length === 0 ? (
        <div className="flex-grow flex items-center justify-center text-slate-400 text-xs">
          No records found for active filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center flex-grow">
          {/* Donut Center */}
          <div className="relative flex justify-center items-center h-[170px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="amount"
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color} 
                      style={{
                        outline: 'none',
                        filter: activeIndex === index ? 'drop-shadow(0px 2px 4px rgba(0,0,0,0.15))' : 'none',
                        transform: activeIndex === index ? 'scale(1.03)' : 'scale(1)',
                        transformOrigin: '50% 50%',
                        transition: 'transform 0.15s ease, filter 0.15s ease',
                        cursor: 'pointer'
                      }}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '10px',
                  }}
                  formatter={(value: any) => [`$${value.toLocaleString()}`, 'Amount']}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Inner Content Text */}
            <div className="absolute text-center flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[9px] font-sans text-slate-400 font-semibold tracking-wider uppercase">Total</span>
              <span className="text-sm font-mono font-bold text-slate-800 dark:text-slate-100">
                ${totalSum.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>

          {/* Slices Legend */}
          <div className="flex flex-col gap-1.5 max-h-[180px] overflow-y-auto pr-1">
            {chartData.map((seg, idx) => {
              const isHovered = activeIndex === idx;
              return (
                <div
                  key={seg.category}
                  className={`flex items-center justify-between p-1 rounded-md transition-all cursor-pointer ${
                    isHovered ? 'bg-slate-50 dark:bg-slate-800/50' : ''
                  }`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: seg.color }} />
                    <span className="text-[11px] font-medium text-slate-650 dark:text-slate-350">
                      {seg.category}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-mono font-bold text-slate-900 dark:text-slate-100 block">
                      ${seg.amount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                    <span className="text-[9px] text-slate-400 block font-medium">
                      {seg.percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
