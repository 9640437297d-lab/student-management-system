import React from 'react';
import { FiCpu, FiAward, FiEye, FiSettings, FiCheckSquare } from 'react-icons/fi';

export default function AboutPage() {
  const technologies = [
    { name: 'React 18', desc: 'Component reusability, hooks (useState, useEffect, useMemo), Controlled form components, state lifting.' },
    { name: 'Vite', desc: 'Blazing fast frontend build tool and hot module replacement dev environment.' },
    { name: 'Tailwind CSS', desc: 'Utility-first CSS framework styled with glassmorphic cards, custom keyframe transitions, and dark modes.' },
    { name: 'Recharts', desc: 'Responsive vector-based SVG charts displaying departmental intake, grades, genders, and score curves.' },
    { name: 'React Router', desc: 'Configured router handlers driving sidebar and navigation panels without flashing refreshes.' },
    { name: 'Local Storage API', desc: 'Persistent local storage sync maintaining registry records, theme modes, and activity logs on reload.' },
  ];

  return (
    <div className="space-y-8 animate-fade-in font-sans text-slate-800 dark:text-slate-200">
      {/* Title */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-xl font-extrabold text-slate-850 dark:text-white tracking-tight">
          About Academia SMS
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Assignment overview, technical specifications, and development details.
        </p>
      </div>

      {/* Intro Card */}
      <div className="p-6 rounded-3xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm leading-relaxed">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
          Assignment Assessment Overview
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          This project implements a fully functional <strong>Student Management System (SMS)</strong> built using React functional components, hooks, and responsive design guidelines. The system demonstrates core React fundamentals including Context API, form handling with custom validations, conditional rendering, local storage state persistence, and responsive UI components.
        </p>
      </div>

      {/* Tech Stack List */}
      <div>
        <h3 className="text-sm font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
          <FiCpu className="w-4 h-4 text-theme" />
          <span>Core Technology Stack</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {technologies.map((t) => (
            <div key={t.name} className="p-5 border border-slate-150 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all duration-200">
              <h4 className="text-sm font-extrabold text-theme uppercase tracking-wider">{t.name}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-450 mt-2 font-semibold leading-relaxed">
                {t.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Portal Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
          <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <FiCheckSquare className="w-4 h-4 text-theme" />
            <span>Key Project Requirements Met</span>
          </h3>
          <ul className="space-y-3.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Full CRUD (Add, Edit, View, and Delete Student) operations</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Strict validations on phone (10-digits), unique roll number, email, and marks (0-100)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Calculated academic ranks, overall grade, GPA, and topper badges</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Light / Dark mode toggle and primary theme color changers</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>CSV imports and exports with full client-side parsing</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Printable transcript report cards with dynamic verification QR codes</span>
            </li>
          </ul>
        </div>

        <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
          <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <FiSettings className="w-4 h-4 text-theme" />
            <span>Extra & Bonus Features Included</span>
          </h3>
          <ul className="space-y-3.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Multi-step student registration wizard form</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Undo delete feature with dynamic toast action handler</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Bulk delete utilizing checkboxes and "Select All" actions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Visual student ID card generator with data upload preview</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Real-time digital clock, date widgets, and system shortcuts</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-theme mt-1.5 shrink-0" />
              <span>Recent activity log history panel and birthday notification feeds</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
