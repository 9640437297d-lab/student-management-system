import React from 'react';
import { NavLink } from 'react-router-dom';
import { useStudentContext } from '../../context/StudentContext';
import { 
  FiGrid, 
  FiUsers, 
  FiBarChart2, 
  FiInfo, 
  FiMail, 
  FiAward, 
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

export default function Sidebar({ isOpen, setIsOpen }) {
  const { themeColor } = useStudentContext();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: FiGrid },
    { name: 'Students', path: '/students', icon: FiUsers },
    { name: 'Statistics', path: '/statistics', icon: FiBarChart2 },
    { name: 'About', path: '/about', icon: FiInfo },
    { name: 'Contact', path: '/contact', icon: FiMail },
  ];

  const activeClass = "flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold text-sm bg-theme text-white shadow-md transition-all duration-200";
  const inactiveClass = "flex items-center gap-3 px-4 py-3.5 rounded-xl font-medium text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200 transition-all duration-200";

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-20 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-30 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ${
          isOpen ? 'w-64' : 'w-20'
        } lg:relative lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-theme text-white shadow-lg shrink-0">
              <FaGraduationCap className="w-6 h-6 animate-pulse-slow" />
            </div>
            {isOpen && (
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent truncate font-sans">
                Academia
              </span>
            )}
          </div>
          
          {/* Collapse toggle (Desktop only) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="hidden lg:flex p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-200"
          >
            {isOpen ? <FiChevronLeft className="w-4 h-4" /> : <FiChevronRight className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => {
                // Auto close sidebar on mobile navigation
                if (window.innerWidth < 1024) {
                  setIsOpen(false);
                }
              }}
              className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
              title={!isOpen ? item.name : undefined}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {isOpen && <span className="font-sans truncate">{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Info panel in Sidebar bottom */}
        {isOpen && (
          <div className="p-4 mx-4 mb-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/80">
            <div className="flex gap-2">
              <FiAward className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 font-sans">
                  Version 2.0
                </h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Responsive SMS Assignment Portal
                </p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
