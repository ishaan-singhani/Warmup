import React, { useState } from 'react';
import { Sparkles, AlertCircle } from 'lucide-react';
import type { GeminiInput } from '../types/planner';
import {
  validateBudget,
  validatePeopleCount,
  validateCookingTime,
} from '../utils/helpers';

interface PlannerFormProps {
  onSubmit: (input: GeminiInput) => void;
  isLoading: boolean;
}

export const PlannerForm: React.FC<PlannerFormProps> = ({ onSubmit, isLoading }) => {
  const [budget, setBudget] = useState('25');
  const [peopleCount, setPeopleCount] = useState('2');
  const [dietary, setDietary] = useState('None');
  const [cookingTime, setCookingTime] = useState('45');
  const [ingredients, setIngredients] = useState('');

  // Errors state
  const [errors, setErrors] = useState<{
    budget?: string | null;
    peopleCount?: string | null;
    cookingTime?: string | null;
  }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger validation
    const budgetErr = validateBudget(budget);
    const peopleErr = validatePeopleCount(peopleCount);
    const timeErr = validateCookingTime(cookingTime);

    if (budgetErr || peopleErr || timeErr) {
      setErrors({
        budget: budgetErr,
        peopleCount: peopleErr,
        cookingTime: timeErr,
      });
      return;
    }

    onSubmit({
      budget: parseFloat(budget),
      people: parseInt(peopleCount, 10),
      diet: dietary,
      cookingTime: cookingTime,
      ingredients: ingredients,
    });
  };

  const handleBudgetChange = (val: string) => {
    setBudget(val);
    setErrors((prev) => ({ ...prev, budget: validateBudget(val) }));
  };

  const handlePeopleChange = (val: string) => {
    setPeopleCount(val);
    setErrors((prev) => ({ ...prev, peopleCount: validatePeopleCount(val) }));
  };

  const handleTimeChange = (val: string) => {
    setCookingTime(val);
    setErrors((prev) => ({ ...prev, cookingTime: validateCookingTime(val) }));
  };

  const hasErrors = !!(errors.budget || errors.peopleCount || errors.cookingTime);

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel w-full rounded-2xl p-6 md:p-8 space-y-6 shadow-sm transition-all duration-300"
      aria-label="Meal Plan Criteria Form"
    >
      <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          Plan Setup
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Customize your budget, dietary limits, and ingredients to build a perfect daily checklist.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Budget Field */}
        <div>
          <label
            htmlFor="input-budget"
            className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
          >
            Daily Budget (USD) <span className="text-rose-500">*</span>
          </label>
          <div className="relative mt-2 rounded-xl shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <span className="text-slate-500 dark:text-slate-500 text-sm">$</span>
            </div>
            <input
              id="input-budget"
              type="number"
              step="0.01"
              min="1"
              value={budget}
              onChange={(e) => handleBudgetChange(e.target.value)}
              aria-invalid={!!errors.budget}
              aria-describedby={errors.budget ? 'error-budget' : undefined}
              className={`w-full rounded-xl border pl-7 pr-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:ring-2 transition-all dark:bg-slate-950 dark:text-white ${
                errors.budget
                  ? 'border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 focus:border-emerald-500 focus:ring-emerald-500/20 dark:border-slate-700'
              }`}
            />
          </div>
          {errors.budget && (
            <p id="error-budget" className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.budget}</span>
            </p>
          )}
        </div>

        {/* People Count Field */}
        <div>
          <label
            htmlFor="input-people"
            className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
          >
            Number of People <span className="text-rose-500">*</span>
          </label>
          <input
            id="input-people"
            type="number"
            min="1"
            max="100"
            value={peopleCount}
            onChange={(e) => handlePeopleChange(e.target.value)}
            aria-invalid={!!errors.peopleCount}
            aria-describedby={errors.peopleCount ? 'error-people' : undefined}
            className={`mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:ring-2 transition-all dark:bg-slate-950 dark:text-white ${
              errors.peopleCount
                ? 'border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-emerald-500 focus:ring-emerald-500/20 dark:border-slate-700'
            }`}
          />
          {errors.peopleCount && (
            <p id="error-people" className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.peopleCount}</span>
            </p>
          )}
        </div>

        {/* Dietary Preference Dropdown */}
        <div>
          <label
            htmlFor="input-dietary"
            className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
          >
            Dietary Preference
          </label>
          <select
            id="input-dietary"
            value={dietary}
            onChange={(e) => setDietary(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white transition-all cursor-pointer"
          >
            <option value="None">None (All Foods)</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
            <option value="Gluten-Free">Gluten-Free</option>
            <option value="Keto">Keto</option>
            <option value="Paleo">Paleo</option>
            <option value="Halal">Halal</option>
            <option value="Kosher">Kosher</option>
          </select>
        </div>

        {/* Cooking Time Field */}
        <div>
          <label
            htmlFor="input-time"
            className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
          >
            Cooking Time Available (mins per meal) <span className="text-rose-500">*</span>
          </label>
          <input
            id="input-time"
            type="number"
            min="5"
            max="480"
            value={cookingTime}
            onChange={(e) => handleTimeChange(e.target.value)}
            aria-invalid={!!errors.cookingTime}
            aria-describedby={errors.cookingTime ? 'error-time' : undefined}
            className={`mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:ring-2 transition-all dark:bg-slate-950 dark:text-white ${
              errors.cookingTime
                ? 'border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-emerald-500 focus:ring-emerald-500/20 dark:border-slate-700'
            }`}
          />
          {errors.cookingTime && (
            <p id="error-time" className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.cookingTime}</span>
            </p>
          )}
        </div>
      </div>

      {/* Available Ingredients Field */}
      <div>
        <label
          htmlFor="input-ingredients"
          className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
        >
          Available Ingredients (Optional)
        </label>
        <textarea
          id="input-ingredients"
          rows={3}
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder="e.g. Eggs, Onion, Tomatoes, Spinach, Garlic"
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-600 transition-all resize-none"
        />
        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5">
          Separate ingredients with commas. The planner will build recipes around what you have to save money.
        </p>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isLoading || hasErrors}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-500/10 hover:brightness-105 hover:shadow-emerald-500/20 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer transition-all duration-200"
      >
        {isLoading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            <span>Creating Your Cooking Plan...</span>
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            <span>Generate AI Cooking Plan</span>
          </>
        )}
      </button>
    </form>
  );
};
