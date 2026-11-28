import React from 'react';
import { Check, AlertCircle } from 'lucide-react';

interface ToastProps {
  message: string | null;
  variant?: 'success' | 'error';
}

export const Toast: React.FC<ToastProps> = ({ message, variant = 'success' }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4 w-full max-w-sm flex justify-center"
    >
      <div
        className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl border text-sm font-medium backdrop-blur-md transition-all duration-200 ${
          variant === 'error'
            ? 'bg-red-950/95 border-red-500/40 text-red-100'
            : 'bg-slate-900/95 dark:bg-[#111A33]/95 border-blue-500/30 text-white'
        }`}
      >
        {variant === 'error' ? (
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
        ) : (
          <Check className="w-4 h-4 text-blue-400 shrink-0" />
        )}
        <span className="truncate">{message}</span>
      </div>
    </div>
  );
};
