import React, { useState } from 'react';
import { Clock, Utensils, CheckSquare, Square } from 'lucide-react';
import type { NewMealPlanItem } from '../types/planner';

interface MealCardProps {
  title: 'Breakfast' | 'Lunch' | 'Dinner';
  meal: NewMealPlanItem;
}

export const MealCard: React.FC<MealCardProps> = ({ title, meal }) => {
  const [activeTab, setActiveTab] = useState<'ingredients' | 'instructions'>('ingredients');
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  const toggleIngredient = (index: number) => {
    setCheckedIngredients((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleStep = (index: number) => {
    setCheckedSteps((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // Visual highlights based on meal types
  const bgStyles = {
    Breakfast: 'from-amber-500/10 to-orange-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
    Lunch: 'from-sky-500/10 to-blue-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20',
    Dinner: 'from-indigo-500/10 to-purple-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/20',
  };

  const badgeStyles = {
    Breakfast: 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300',
    Lunch: 'bg-sky-100 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300',
    Dinner: 'bg-indigo-100 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300',
  };

  return (
    <div className="glass-panel flex flex-col rounded-2xl border border-slate-200/60 dark:border-slate-800/60 overflow-hidden hover:shadow-md transition-all duration-300">
      {/* Header */}
      <div className={`bg-gradient-to-r p-5 border-b ${bgStyles[title]}`}>
        <div className="flex items-center justify-between">
          <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${badgeStyles[title]}`}>
            {title}
          </span>
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <Clock className="h-3.5 w-3.5" />
            <span>Ready in {meal.prepTime} + {meal.cookingTime}</span>
          </div>
        </div>
        <h3 className="mt-3 font-display text-lg font-bold leading-tight text-slate-900 dark:text-white">
          {meal.recipeName}
        </h3>
        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300/85 line-clamp-2 leading-relaxed">
          {meal.description}
        </p>
      </div>

      {/* Info Stats */}
      <div className="flex border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-1 items-center justify-center gap-1.5 py-3 border-r border-slate-100 dark:border-slate-800">
          <Utensils className="h-3.5 w-3.5 text-slate-400" />
          <span>Prep: <strong>{meal.prepTime}</strong></span>
        </div>
        <div className="flex flex-1 items-center justify-center gap-1.5 py-3">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          <span>Cook: <strong>{meal.cookingTime}</strong></span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('ingredients')}
          className={`flex-1 py-2.5 text-xs font-bold text-center border-b-2 cursor-pointer transition-all ${
            activeTab === 'ingredients'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
          aria-selected={activeTab === 'ingredients'}
          role="tab"
        >
          Ingredients ({meal.ingredients.length})
        </button>
        <button
          onClick={() => setActiveTab('instructions')}
          className={`flex-1 py-2.5 text-xs font-bold text-center border-b-2 cursor-pointer transition-all ${
            activeTab === 'instructions'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
          aria-selected={activeTab === 'instructions'}
          role="tab"
        >
          Instructions ({meal.instructions.length} steps)
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 p-5 min-h-[220px]">
        {activeTab === 'ingredients' ? (
          <ul className="space-y-2.5" role="list">
            {meal.ingredients.map((ing, idx) => (
              <li
                key={idx}
                onClick={() => toggleIngredient(idx)}
                className="flex items-start gap-2.5 text-xs cursor-pointer select-none text-slate-600 dark:text-slate-300"
              >
                <button
                  type="button"
                  className="shrink-0 text-slate-400 hover:text-emerald-500 transition-colors cursor-pointer mt-0.5"
                  aria-label={`Mark ${ing} as retrieved`}
                >
                  {checkedIngredients[idx] ? (
                    <CheckSquare className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Square className="h-4 w-4" />
                  )}
                </button>
                <span className={checkedIngredients[idx] ? 'line-through text-slate-400 dark:text-slate-500' : ''}>
                  {ing}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <ol className="space-y-3.5" role="list">
            {meal.instructions.map((step, idx) => (
              <li
                key={idx}
                onClick={() => toggleStep(idx)}
                className="flex items-start gap-3 text-xs cursor-pointer select-none text-slate-600 dark:text-slate-300"
              >
                <button
                  type="button"
                  className="shrink-0 text-slate-400 hover:text-emerald-500 transition-colors cursor-pointer mt-0.5"
                  aria-label={`Mark step ${idx + 1} as completed`}
                >
                  {checkedSteps[idx] ? (
                    <CheckSquare className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Square className="h-4 w-4" />
                  )}
                </button>
                <span className={checkedSteps[idx] ? 'line-through text-slate-400 dark:text-slate-500' : ''}>
                  <strong className="text-slate-800 dark:text-slate-200">Step {idx + 1}:</strong> {step}
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
};
