import React from 'react';
import { ArrowRightLeft, HelpCircle } from 'lucide-react';

interface SubstitutionsCardProps {
  substitutions: string[];
}

export const SubstitutionsCard: React.FC<SubstitutionsCardProps> = ({ substitutions }) => {
  return (
    <div className="glass-panel rounded-2xl border border-slate-200/60 dark:border-slate-800/60 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
        <ArrowRightLeft className="h-5 w-5 text-emerald-500" />
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Smart Substitutions
        </h2>
      </div>

      <div className="mt-5 space-y-3.5 max-h-[400px] overflow-y-auto pr-2">
        {substitutions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-center text-slate-400">
            <HelpCircle className="h-8 w-8 text-slate-300 mb-2" />
            <p className="text-xs">No substitutions required for this plan. All ingredients fit your dietary preferences!</p>
          </div>
        ) : (
          substitutions.map((sub, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-100 hover:border-emerald-500/20 dark:border-slate-800/40 dark:hover:border-emerald-500/10 bg-slate-50/20 dark:bg-slate-900/10 transition-all duration-200"
            >
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 mt-0.5">
                <ArrowRightLeft className="h-3.5 w-3.5" />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {sub}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
