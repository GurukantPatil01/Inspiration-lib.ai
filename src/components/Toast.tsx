import React from 'react';
import { Check, Info, AlertCircle } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'info' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white rounded-xl px-4 py-3 border border-slate-800 shadow-2xl text-xs font-medium animate-in fade-in slide-in-from-bottom-2 duration-200">
      {type === 'success' && <Check className="w-4 h-4 text-emerald-400" />}
      {type === 'info' && <Info className="w-4 h-4 text-sky-400" />}
      {type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400" />}
      <span>{message}</span>
      <button 
        onClick={onClose}
        className="ml-3 text-[10px] text-slate-400 hover:text-white uppercase font-bold"
      >
        Dismiss
      </button>
    </div>
  );
};
