import React from 'react';
import { Landmark, CheckCircle2, AlertTriangle } from 'lucide-react';
import { formatCurrency, calculateBudgetStats } from '../utils/helpers';

interface BudgetCardProps {
  targetBudget: number;
  peopleCount: number;
  budgetStatus: string;
  estimatedCost: number;
}

export const BudgetCard: React.FC<BudgetCardProps> = ({
  targetBudget,
  peopleCount,
  budgetStatus,
  estimatedCost,
}) => {
  const { percent, status } = calculateBudgetStats(targetBudget, estimatedCost);

  // Status-specific configuration
  const statusConfig = {
    safe: {
      text: 'Within Budget',
      bgColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
      barColor: 'bg-emerald-500',
      icon: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
    },
    warning: {
      text: 'Approaching Limit',
      bgColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      barColor: 'bg-amber-500',
      icon: <AlertTriangle className="h-5 w-5 text-amber-500" />,
    },
    danger: {
      text: 'Exceeded Budget',
      bgColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
      barColor: 'bg-rose-500',
      icon: <AlertTriangle className="h-5 w-5 text-rose-500" />,
    },
  };

  const currentStatus = statusConfig[status];
  const costPerPerson = estimatedCost / (peopleCount || 1);

  return (
    <div className="glass-panel rounded-2xl border border-slate-200/60 dark:border-slate-800/60 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <Landmark className="h-5 w-5 text-emerald-500" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Budget Feasibility
          </h2>
        </div>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${currentStatus.bgColor}`}>
          {currentStatus.text}
        </span>
      </div>

      {/* Numerical Stats */}
      <div className="mt-5 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-slate-50/50 p-3.5 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/40">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Target Budget</span>
          <p className="mt-1 font-display text-lg font-extrabold text-slate-900 dark:text-white">
            {formatCurrency(targetBudget)}
          </p>
        </div>
        <div className="rounded-xl bg-slate-50/50 p-3.5 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/40">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Estimated Cost</span>
          <p className="mt-1 font-display text-lg font-extrabold text-slate-900 dark:text-white">
            {formatCurrency(estimatedCost)}
          </p>
        </div>
      </div>

      {/* Progress Bar Visual */}
      <div className="mt-5 space-y-2">
        <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span>Budget Utilization</span>
          <span className={percent > 100 ? 'text-rose-500 font-bold' : 'font-mono'}>{percent}%</span>
        </div>
        <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${currentStatus.barColor}`}
            style={{ width: `${Math.min(percent, 100)}%` }}
          />
        </div>
      </div>

      {/* Cost per Person Metric */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4 text-xs">
        <span className="text-slate-500 dark:text-slate-400">Cost per person ({peopleCount} people)</span>
        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-bold font-mono text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400">
          {formatCurrency(costPerPerson)} / person
        </span>
      </div>

      {/* Explanatory Message */}
      <div className="mt-4 flex gap-2.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/20 p-4 border border-slate-100 dark:border-slate-800/20 text-xs text-slate-600 dark:text-slate-300">
        <div className="shrink-0 mt-0.5">
          {currentStatus.icon}
        </div>
        <p className="leading-relaxed">
          {budgetStatus}
        </p>
      </div>
    </div>
  );
};
