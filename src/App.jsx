import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { StudentProvider, useStudentContext } from './context/StudentContext';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

// Layout & Common Components
import Sidebar from './components/Common/Sidebar';
import Navbar from './components/Common/Navbar';
import Footer from './components/Common/Footer';
import Loader from './components/Common/Loader';
import ToastContainer from './components/Common/Toast';

// Pages
import DashboardPage from './pages/DashboardPage';
import StudentManagementPage from './pages/StudentManagementPage';
import StatisticsPage from './pages/StatisticsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { theme, setTheme } = useStudentContext();
  const navigate = useNavigate();

  // Keyboard Shortcuts Setup
  const shortcuts = {
    'alt+d': () => navigate('/'),
    'alt+s': () => navigate('/students'),
    'alt+t': () => navigate('/statistics'),
    'alt+a': () => navigate('/about'),
    'alt+c': () => navigate('/contact'),
    'alt+k': () => setTheme(theme === 'light' ? 'dark' : 'light'),
  };

  useKeyboardShortcuts(shortcuts);

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      {/* Sidebar Menu (collapsible) */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Layout Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Navigation Bar */}
        <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

        {/* Dynamic Route Pages Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto max-w-[1600px] w-full mx-auto">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/students" element={<StudentManagementPage />} />
            <Route path="/statistics" element={<StatisticsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<DashboardPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Global Utilities */}
      <Loader />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <StudentProvider>
        <AppContent />
      </StudentProvider>
    </Router>
  );
}
