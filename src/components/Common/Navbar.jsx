import React, { useState, useEffect } from 'react';
import { useStudentContext } from '../../context/StudentContext';
import { 
  FiMenu, 
  FiSun, 
  FiMoon, 
  FiBell, 
  FiLayers, 
  FiKey, 
  FiCheck,
  FiCalendar
} from 'react-icons/fi';
import Modal from './Modal';

export default function Navbar({ isSidebarOpen, setIsSidebarOpen }) {
  const { 
    theme, 
    setTheme, 
    themeColor, 
    setThemeColor, 
    students,
    activityLog 
  } = useStudentContext();

  const [time, setTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Digital clock update
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Compute birthdate notifications & activities dynamically
  useEffect(() => {
    const today = new Date();
    const currentMonthDay = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    
    const birthdayAlerts = students
      .filter((s) => {
        if (!s.dob) return false;
        // dob format typically YYYY-MM-DD
        const parts = s.dob.split('-');
        if (parts.length !== 3) return false;
        return `${parts[1]}-${parts[2]}` === currentMonthDay;
      })
      .map((s) => ({
        id: `bday-${s.id}`,
        title: `Birthday Alert! 🎂`,
        message: `Today is ${s.name}'s birthday (${s.rollNo})! Wish them well.`,
        type: 'birthday',
        time: 'Today',
      }));

    const recentLogs = activityLog.slice(0, 3).map((log) => ({
      id: log.id,
      title: log.type.toUpperCase().replace('_', ' '),
      message: log.details,
      type: 'activity',
      time: new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }));

    setNotifications([...birthdayAlerts, ...recentLogs]);
  }, [students, activityLog]);

  const colorThemes = [
    { name: 'blue', color: 'bg-blue-500' },
    { name: 'indigo', color: 'bg-indigo-500' },
    { name: 'emerald', color: 'bg-emerald-500' },
    { name: 'rose', color: 'bg-rose-500' },
    { name: 'amber', color: 'bg-amber-500' },
  ];

  const formatClock = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: '2-digit', year: 'numeric' });
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-all duration-300">
      <div className="flex items-center gap-4">
        {/* Toggle button */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
        >
          <FiMenu className="w-6 h-6" />
        </button>

        {/* Date / Time clock */}
        <div className="hidden sm:flex flex-col">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
            <FiCalendar className="w-3.5 h-3.5" />
            <span>{formatDate(time)}</span>
          </div>
          <span className="text-sm font-semibold tracking-wide text-slate-800 dark:text-slate-100 font-mono mt-0.5">
            {formatClock(time)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Color Palette Theme Switcher */}
        <div className="relative group flex items-center">
          <button
            title="Theme Palette"
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
          >
            <FiLayers className="w-5 h-5" />
          </button>
          
          {/* Dropdown styling (shows on hover) */}
          <div className="absolute right-0 top-10 hidden group-hover:block w-48 mt-2 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50 animate-scale-up">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
              Accent Color
            </h4>
            <div className="flex justify-between items-center">
              {colorThemes.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setThemeColor(c.name)}
                  className={`w-6 h-6 rounded-full ${c.color} relative flex items-center justify-center transition-transform hover:scale-110 shadow-sm`}
                >
                  {themeColor === c.name && (
                    <FiCheck className="w-3 h-3 text-white font-bold" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dark Mode Switcher */}
        <button
          title="Toggle Light/Dark Theme"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
        >
          {theme === 'light' ? <FiMoon className="w-5 h-5" /> : <FiSun className="w-5 h-5" />}
        </button>

        {/* Keyboard Shortcuts Guide */}
        <button
          title="Keyboard Shortcuts"
          onClick={() => setShowShortcuts(true)}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
        >
          <FiKey className="w-5 h-5" />
        </button>

        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
          >
            <FiBell className="w-5 h-5" />
            {notifications.length > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 mt-3 w-80 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 animate-scale-up">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                    Notifications
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-theme/10 text-theme rounded-full">
                    {notifications.length} New
                  </span>
                </div>
                <div className="mt-3 space-y-3 max-h-64 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="py-4 text-center text-xs text-slate-500">
                      No notifications at this time.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div 
                        key={n.id}
                        className={`p-2.5 rounded-xl border transition-colors ${
                          n.type === 'birthday' 
                            ? 'border-amber-100 bg-amber-50/50 dark:border-amber-950/20 dark:bg-amber-950/5' 
                            : 'border-slate-100 bg-slate-50/50 dark:border-slate-800/30 dark:bg-slate-800/10'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <span className={`text-xs font-bold ${
                            n.type === 'birthday' ? 'text-amber-600 dark:text-amber-400' : 'text-theme'
                          }`}>
                            {n.title}
                          </span>
                          <span className="text-[9px] text-slate-400 font-medium">
                            {n.time}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-normal font-sans">
                          {n.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Keyboard Shortcuts Modal */}
      <Modal
        isOpen={showShortcuts}
        onClose={() => setShowShortcuts(false)}
        title="Keyboard Shortcuts Reference"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Use these global keyboard shortcuts to quickly navigate the portal.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Go to Dashboard
              </span>
              <kbd className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-350 dark:border-slate-700 rounded shadow text-xs font-mono font-bold">
                Alt + D
              </kbd>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Go to Students Management
              </span>
              <kbd className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-350 dark:border-slate-700 rounded shadow text-xs font-mono font-bold">
                Alt + S
              </kbd>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Go to Statistics
              </span>
              <kbd className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-350 dark:border-slate-700 rounded shadow text-xs font-mono font-bold">
                Alt + T
              </kbd>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Go to About
              </span>
              <kbd className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-350 dark:border-slate-700 rounded shadow text-xs font-mono font-bold">
                Alt + A
              </kbd>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Go to Contact
              </span>
              <kbd className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-350 dark:border-slate-700 rounded shadow text-xs font-mono font-bold">
                Alt + C
              </kbd>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Toggle Dark Mode
              </span>
              <kbd className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-350 dark:border-slate-700 rounded shadow text-xs font-mono font-bold">
                Alt + K
              </kbd>
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <button
              onClick={() => setShowShortcuts(false)}
              className="px-4 py-2 bg-theme text-white text-sm font-semibold rounded-xl shadow hover:bg-theme-hover transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      </Modal>
    </header>
  );
}
