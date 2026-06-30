import React from 'react';
import { useStudentContext } from '../../context/StudentContext';
import { FiX, FiCheckCircle, FiAlertTriangle, FiInfo, FiAlertCircle } from 'react-icons/fi';

export default function ToastContainer() {
  const { toasts, removeToast } = useStudentContext();

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <FiCheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'warning':
        return <FiAlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'error':
        return <FiAlertCircle className="w-5 h-5 text-rose-500" />;
      default:
        return <FiInfo className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case 'success':
        return 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/20';
      case 'warning':
        return 'border-amber-500 bg-amber-50/90 dark:bg-amber-950/20';
      case 'error':
        return 'border-rose-500 bg-rose-50/90 dark:bg-rose-950/20';
      default:
        return 'border-blue-500 bg-blue-50/90 dark:bg-blue-950/20';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 max-w-md w-full sm:w-96 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 p-4 rounded-xl border glass-panel shadow-lg pointer-events-auto transition-all duration-300 transform translate-x-0 animate-slide-in ${getBgColor(
            toast.type
          )}`}
        >
          <div className="mt-0.5">{getIcon(toast.type)}</div>
          <div className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-200">
            {toast.message}
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
