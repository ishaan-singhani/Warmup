import React, { useState } from 'react';
import { ShoppingCart, CheckSquare, Square } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

interface GroceryCardProps {
  groceryList: string[];
  estimatedCost: number;
}

export const GroceryCard: React.FC<GroceryCardProps> = ({ groceryList, estimatedCost }) => {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="glass-panel rounded-2xl border border-slate-200/60 dark:border-slate-800/60 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-emerald-500" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Grocery Checklist
          </h2>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          Est. Total: {formatCurrency(estimatedCost)}
        </span>
      </div>

      <div className="mt-5 space-y-4 max-h-[400px] overflow-y-auto pr-2">
        {groceryList.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">No grocery items needed.</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="list">
            {groceryList.map((item, idx) => {
              const isChecked = !!checkedItems[idx];
              return (
                <li
                  key={idx}
                  onClick={() => toggleItem(idx)}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-100 hover:border-slate-200 dark:border-slate-800/40 dark:hover:border-slate-800 bg-slate-50/30 dark:bg-slate-900/10 cursor-pointer select-none text-xs text-slate-600 dark:text-slate-300 transition-all"
                >
                  <button
                    type="button"
                    className="text-slate-400 hover:text-emerald-500 transition-colors cursor-pointer shrink-0"
                    aria-label={`Mark ${item} as purchased`}
                  >
                    {isChecked ? (
                      <CheckSquare className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Square className="h-4 w-4" />
                    )}
                  </button>
                  <span className={isChecked ? 'line-through text-slate-400 dark:text-slate-500' : 'font-medium'}>
                    {item}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};
