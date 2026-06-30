import React from 'react';
import { useStudentContext } from '../../context/StudentContext';

export default function Loader() {
  const { loading } = useStudentContext();

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm transition-opacity duration-300">
      <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-100 dark:border-slate-800 animate-scale-up">
        {/* Animated Double-ring Spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-slate-200 dark:border-slate-800"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-theme border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-4 border-slate-200 dark:border-slate-800"></div>
          <div className="absolute inset-2 rounded-full border-4 border-b-theme border-r-transparent border-t-transparent border-l-transparent animate-spin [animation-duration:1s] [animation-direction:reverse]"></div>
        </div>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 animate-pulse">
          Processing...
        </p>
      </div>
    </div>
  );
}
