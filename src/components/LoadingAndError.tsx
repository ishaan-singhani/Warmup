import React from 'react';
import { AlertCircle, RotateCcw, HelpCircle } from 'lucide-react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="space-y-8 animate-pulse" aria-hidden="true">
      {/* Top Cards (Budget analysis, etc) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="h-44 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-44 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-44 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>

      {/* Main Recipe Cards */}
      <div className="space-y-6">
        <h3 className="h-6 w-48 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div className="flex justify-between items-center">
                <div className="h-6 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-5 w-16 rounded bg-slate-200 dark:bg-slate-800" />
              </div>
              <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="space-y-2 pt-2">
                <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-11/12 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = ({ message, onRetry }) => {
  return (
    <div
      className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6 dark:border-rose-900/40 dark:bg-rose-950/10 transition-all duration-300"
      role="alert"
    >
      <div className="flex flex-col items-center text-center sm:flex-row sm:text-left gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400">
          <AlertCircle className="h-6 w-6" />
        </div>
        <div className="flex-1 space-y-1">
          <h3 className="font-display font-bold text-rose-900 dark:text-rose-400">
            Generation Failed
          </h3>
          <p className="text-sm text-rose-700 dark:text-rose-300/80 leading-relaxed">
            {message}
          </p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        )}
      </div>

      {message.includes('API Key') && (
        <div className="mt-4 border-t border-rose-200/50 dark:border-rose-950/45 pt-4 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1.5 justify-center sm:justify-start">
          <HelpCircle className="h-3.5 w-3.5" />
          <span>Please check your Gemini API key in settings at the top right of the page.</span>
        </div>
      )}
    </div>
  );
};
