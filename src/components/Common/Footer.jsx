import React from 'react';
import { useStudentContext } from '../../context/StudentContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-6 px-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm font-medium text-slate-500 dark:text-slate-400 font-sans">
          &copy; {currentYear} Academia Student Portal. Created for Academic Assessment.
        </div>
        <div className="flex gap-6 text-sm font-semibold text-slate-400 dark:text-slate-500 font-sans">
          <a href="#privacy" className="hover:text-theme transition-colors">Privacy Policy</a>
          <a href="#terms" className="hover:text-theme transition-colors">Terms of Service</a>
          <a href="#support" className="hover:text-theme transition-colors">Admin Support</a>
        </div>
      </div>
    </footer>
  );
}
