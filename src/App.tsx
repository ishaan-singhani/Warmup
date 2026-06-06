import { useState } from 'react';
import { Header } from './components/Header';
import { ApiKeyModal } from './components/ApiKeyModal';
import { PlannerForm } from './components/PlannerForm';
import { LoadingSkeleton, ErrorBanner } from './components/LoadingAndError';
import { BudgetCard } from './components/BudgetCard';
import { GroceryCard } from './components/GroceryCard';
import { SubstitutionsCard } from './components/SubstitutionsCard';
import { MealCard } from './components/MealCard';
import { TimelineCard } from './components/TimelineCard';
import type { GeminiInput, NewFullPlanResponse } from './types/planner';
import { generateMealPlan } from './services/gemini';
import { Key, UtensilsCrossed, Sparkles } from 'lucide-react';

function App() {
  const [apiKey, setApiKey] = useState<string>(() => {
    // Check environment variable or fallback to localStorage
    return import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('gemini_api_key') || '';
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<NewFullPlanResponse | null>(null);
  const [lastInput, setLastInput] = useState<GeminiInput | null>(null);

  const handleSaveApiKey = (newKey: string) => {
    setApiKey(newKey);
    if (newKey) {
      localStorage.setItem('gemini_api_key', newKey);
    } else {
      localStorage.removeItem('gemini_api_key');
    }
  };

  const handleGenerate = async (input: GeminiInput) => {
    // Check if key is configured either in env or local storage
    if (!apiKey) {
      setIsSettingsOpen(true);
      setError('Gemini API key is required. Please set it in the Settings modal or local environment.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setLastInput(input);
    setPlan(null);

    try {
      const generatedPlan = await generateMealPlan(input);
      setPlan(generatedPlan);
      
      // Smooth scroll to results
      setTimeout(() => {
        const resultsEl = document.getElementById('results-section');
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (lastInput) {
      handleGenerate(lastInput);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      {/* Navigation Header */}
      <Header
        onOpenSettings={() => setIsSettingsOpen(true)}
        isKeyConfigured={!!apiKey}
      />

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Banner warning if API Key is not set */}
        {!apiKey && (
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 p-5 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 animate-fade-in"
            role="status"
          >
            <div className="flex items-start gap-3 text-center sm:text-left">
              <Key className="h-5 w-5 shrink-0 text-amber-500 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">Gemini API Key Required</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  To generate custom meal plans using AI, you need to configure a Gemini API key.
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors cursor-pointer shrink-0"
            >
              Configure Key
            </button>
          </div>
        )}

        {/* Hero Section */}
        <section className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
            AI Cooking & Meal Planner
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Generate custom recipes, organized checklists, substitution recommendations, and real-time budget feasibility checkouts using AI.
          </p>
        </section>

        {/* Form and Input Setup */}
        <section className="max-w-3xl mx-auto">
          <PlannerForm onSubmit={handleGenerate} isLoading={isLoading} />
        </section>

        {/* Loading state indicator */}
        {isLoading && (
          <section id="loading-section" className="space-y-6 max-w-7xl mx-auto border-t border-slate-200/40 dark:border-slate-800/40 pt-8">
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-500 animate-spin" />
              <h2 className="font-display text-lg font-bold">Assembling your custom culinary schedule...</h2>
            </div>
            <LoadingSkeleton />
          </section>
        )}

        {/* Error state indicator */}
        {error && (
          <section id="error-section" className="max-w-3xl mx-auto">
            <ErrorBanner message={error} onRetry={lastInput ? handleRetry : undefined} />
          </section>
        )}

        {/* Results Dashboard */}
        {plan && lastInput && !isLoading && !error && (
          <section
            id="results-section"
            className="space-y-8 border-t border-slate-200/40 dark:border-slate-800/40 pt-8 animate-slide-up"
            aria-label="Generated Cooking Plan"
          >
            {/* Subsection header */}
            <div className="flex items-center justify-center gap-2.5">
              <UtensilsCrossed className="h-6 w-6 text-emerald-500" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                Your AI Culinary Plan
              </h2>
            </div>

            {/* Top Cards: Budget & Shopping & Timeline */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="space-y-6">
                <BudgetCard
                  targetBudget={lastInput.budget}
                  peopleCount={lastInput.people}
                  budgetStatus={plan.budgetStatus}
                  estimatedCost={plan.estimatedCost}
                />
                <TimelineCard timeline={plan.timeline} />
              </div>
              <div className="lg:col-span-2 space-y-6">
                <GroceryCard groceryList={plan.groceryList} estimatedCost={plan.estimatedCost} />
                <SubstitutionsCard substitutions={plan.substitutions} />
              </div>
            </div>

            {/* Meal Plan Recipes Breakdown */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white border-l-4 border-emerald-500 pl-3">
                Daily Recipes Breakdown
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <MealCard title="Breakfast" meal={plan.breakfast} />
                <MealCard title="Lunch" meal={plan.lunch} />
                <MealCard title="Dinner" meal={plan.dinner} />
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer copyright and access details */}
      <footer className="border-t border-slate-200/60 dark:border-slate-900 mt-16 py-6 text-center text-xs text-slate-400 dark:text-slate-600">
        <p>&copy; {new Date().getFullYear()} AI Cooking Planner. Built with React, Vite & Gemini.</p>
        <p className="mt-1">All grocery estimations and substitution recommendations are powered by Gemini models.</p>
      </footer>

      {/* Settings Modal */}
      <ApiKeyModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveApiKey}
        currentKey={apiKey}
      />
    </div>
  );
}

export default App;
