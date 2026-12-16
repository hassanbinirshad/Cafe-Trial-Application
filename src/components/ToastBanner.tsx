import React from 'react';
import { useCafe } from '../context/CafeContext';

export function ToastBanner() {
  const { toastMessage } = useCafe();

  return (
    <div
      className={`fixed top-20 left-1/2 -translate-x-1/2 z-[60] bg-primary text-on-primary px-4 py-2.5 rounded-full shadow-xl flex items-center gap-2 transition-all duration-300 pointer-events-none ${
        toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
      }`}
      role="status"
      aria-live="polite"
    >
      <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">
        check_circle
      </span>
      <span className="text-[12px] font-semibold whitespace-nowrap">{toastMessage}</span>
    </div>
  );
}
