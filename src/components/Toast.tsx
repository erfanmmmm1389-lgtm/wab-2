import React from 'react';
import { Check, Info } from 'lucide-react';

export interface ToastMessage {
  id: string;
  text: string;
  type?: 'success' | 'info';
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 pointer-events-none w-[90%] max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-[#241B18] text-[#FAF7F2] px-4 py-3 rounded-lg shadow-xl flex items-center justify-between gap-3 text-sm animate-fade-in border border-[#B38E5D]/30"
          style={{ animationDuration: '200ms' }}
        >
          <div className="flex items-center gap-2.5">
            {toast.type === 'info' ? (
              <Info className="w-4 h-4 text-[#B38E5D] shrink-0" />
            ) : (
              <Check className="w-4 h-4 text-[#B38E5D] shrink-0" />
            )}
            <span className="font-medium text-xs sm:text-sm">{toast.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
