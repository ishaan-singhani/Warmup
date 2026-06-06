import React, { useEffect, useRef, useState } from 'react';
import { X, Key, CheckCircle, ExternalLink, AlertCircle } from 'lucide-react';
import { isValidApiKeyFormat } from '../services/gemini';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (key: string) => void;
  currentKey: string;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  onClose,
  onSave,
  currentKey,
}) => {
  const [keyInput, setKeyInput] = useState(currentKey);
  const [error, setError] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setKeyInput(currentKey);
      setError(null);
      setIsSaved(false);
      // Accessibility: Focus the input when modal opens
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, currentKey]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyInput.trim()) {
      setError('API key cannot be empty. If you want to clear the key, delete it.');
      return;
    }
    if (!isValidApiKeyFormat(keyInput)) {
      setError('The API key structure looks incorrect. Gemini API keys are typically at least 30 characters.');
      return;
    }

    setError(null);
    onSave(keyInput.trim());
    setIsSaved(true);
    setTimeout(() => {
      onClose();
    }, 800);
  };

  const handleClear = () => {
    onSave('');
    setKeyInput('');
    setError(null);
    setIsSaved(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm dark:bg-slate-950/80 transition-opacity animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 animate-scale-up"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Key className="h-5 w-5 text-emerald-500" />
            <h2 id="modal-title" className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Gemini API Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
            aria-label="Close settings dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            This application uses the official Google Gemini API to generate custom recipes, shopping lists, and analyses.
          </p>

          <div>
            <label
              htmlFor="gemini-key"
              className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Gemini API Key
            </label>
            <input
              id="gemini-key"
              ref={inputRef}
              type="password"
              value={keyInput}
              onChange={(e) => {
                setKeyInput(e.target.value);
                if (error) setError(null);
                if (isSaved) setIsSaved(false);
              }}
              placeholder="AIzaSy..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-600 transition-all outline-none"
              autoComplete="off"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/20 p-3.5 text-xs text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-950/45">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {isSaved && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 p-3.5 text-xs text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/45">
              <CheckCircle className="h-4 w-4 shrink-0" />
              <span>API key updated successfully!</span>
            </div>
          )}

          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>Don't have a key?</span>
            <a
              href="https://aistudio.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-emerald-500 font-semibold hover:underline"
            >
              Get Gemini key free
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            {currentKey && (
              <button
                type="button"
                onClick={handleClear}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-rose-500 hover:bg-rose-50 dark:border-slate-800 dark:hover:bg-rose-950/20 cursor-pointer transition-colors"
              >
                Clear Key
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-500/10 hover:brightness-105 active:scale-[0.98] cursor-pointer transition-all"
            >
              Save Key
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
