import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudentContext } from '../context/StudentContext';
import { getStats, calculateRanks } from '../utils/statisticsHelper';
import { 
  FiUsers, 
  FiUserCheck, 
  FiUserX, 
  FiAward, 
  FiPercent, 
  FiArrowRight, 
  FiActivity, 
  FiStar, 
  FiCalendar
} from 'react-icons/fi';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';

export default function DashboardPage() {
  const { students, favorites, activityLog, themeColor } = useStudentContext();
  const navigate = useNavigate();

  // Statistics calculations
  const stats = useMemo(() => getStats(students), [students]);
  const rankedStudents = useMemo(() => calculateRanks(students), [students]);

  // Top 3 students (toppers)
  const topToppers = useMemo(() => {
    return rankedStudents.slice(0, 3);
  }, [rankedStudents]);

  // Chart 1: Department Data
  const departmentChartData = useMemo(() => {
    const counts = {};
    students.forEach((s) => {
      counts[s.dept] = (counts[s.dept] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [students]);

  // Chart 2: Pass vs Fail Data
  const passFailChartData = useMemo(() => {
    return [
      { name: 'Passed', value: stats.passed, color: '#10b981' },
      { name: 'Failed', value: stats.failed, color: '#f43f5e' },
    ].filter((item) => item.value > 0);
  }, [stats]);

  // Accent color mapping based on Context state
  const themeColorsMap = {
    blue: '#3b82f6',
    indigo: '#6366f1',
    emerald: '#10b981',
    rose: '#f43f5e',
    amber: '#f59e0b',
  };

  const currentThemeColorHex = themeColorsMap[themeColor] || '#3b82f6';

  // Birthdays today checking
  const birthdaysToday = useMemo(() => {
    const today = new Date();
    const currentMonthDay = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    return students.filter((s) => {
      if (!s.dob) return false;
      const parts = s.dob.split('-');
      return parts.length === 3 && `${parts[1]}-${parts[2]}` === currentMonthDay;
    });
  }, [students]);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome banner & real-time info card */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-theme text-white shadow-xl overflow-hidden animate-scale-up">
        {/* Abstract background layers */}
        <div className="absolute inset-0 bg-white/10 [clip-path:polygon(0_0,100%_0,100%_40%,0_80%)]"></div>
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-sans">
              Welcome to Academia Portal
            </h1>
            <p className="text-xs sm:text-sm text-slate-150 mt-1 max-w-xl font-medium font-sans">
              Manage student registrations, visualize academic distributions, track performance metrics, and generate report transcript cards effortlessly.
            </p>
          </div>
          <button
            onClick={() => navigate('/students')}
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-theme hover:bg-slate-50 text-xs font-black uppercase tracking-wider rounded-xl shadow-lg transition-transform hover:scale-105"
          >
            <span>Manage Records</span>
            <FiArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Birthday Banner (Conditional alert) */}
      {birthdaysToday.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/15 border border-amber-250 dark:border-amber-900/50 flex items-center gap-3 animate-scale-up">
          <span className="text-xl">🎂</span>
          <div className="flex-1 text-xs font-semibold text-amber-800 dark:text-amber-400">
            <span className="font-extrabold">Birthday alert! </span>
            {birthdaysToday.map((s) => s.name).join(', ')} {birthdaysToday.length === 1 ? 'has' : 'have'} a birthday today. Wish them a fantastic day!
          </div>
        </div>
      )}

      {/* Stats Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Students */}
        <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Total Students
            </span>
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
              <FiUsers className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-black text-slate-850 dark:text-white font-mono mt-3">
            {stats.total}
          </h3>
        </div>

        {/* Passed Students */}
        <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Passed (&gt;=50)
            </span>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
              <FiUserCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-3">
            <h3 className="text-2xl font-black text-slate-850 dark:text-white font-mono">
              {stats.passed}
            </h3>
            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
              {stats.passPercentage}%
            </span>
          </div>
        </div>

        {/* Failed Students */}
        <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Failed (&lt;50)
            </span>
            <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500">
              <FiUserX className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-3">
            <h3 className="text-2xl font-black text-slate-850 dark:text-white font-mono">
              {stats.failed}
            </h3>
            <span className="text-[10px] font-bold text-rose-500 bg-rose-500/10 px-1.5 py-0.5 rounded-full">
              {(100 - stats.passPercentage).toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Class Average Marks */}
        <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Class Average
            </span>
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
              <FiPercent className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-black text-slate-850 dark:text-white font-mono mt-3">
            {stats.averageMarks}
          </h3>
        </div>

        {/* Highest Marks */}
        <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Highest Marks
            </span>
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500">
              <FiAward className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-black text-slate-850 dark:text-white font-mono mt-3">
            {stats.highestMarks}
          </h3>
        </div>
      </div>

      {/* Analytics & Charts Area */}
      {students.length === 0 ? (
        <div className="p-12 text-center border border-slate-200 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900">
          <FiUsers className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No Analytics Available</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm mx-auto mt-1 mb-5">
            Add or import student records in the student management section to view graphical academic stats.
          </p>
          <button
            onClick={() => navigate('/students')}
            className="px-4 py-2 bg-theme text-white text-xs font-bold rounded-xl shadow hover:bg-theme-hover transition-colors"
          >
            Go to Student Panel
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Department Bar Chart */}
          <div className="lg:col-span-2 p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
            <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider mb-5">
              Students by Department
            </h3>
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis 
                    dataKey="name" 
                    stroke="#94a3b8" 
                    fontSize={10} 
                    fontWeight={600} 
                    tickFormatter={(v) => (v.length > 12 ? `${v.slice(0, 10)}..` : v)}
                  />
                  <YAxis stroke="#94a3b8" fontSize={10} fontWeight={600} />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '12px', 
                      border: 'none', 
                      boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', 
                      fontFamily: 'sans-serif', 
                      fontSize: '11px',
                      fontWeight: '600'
                    }} 
                  />
                  <Bar dataKey="value" fill={currentThemeColorHex} radius={[8, 8, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pass vs Fail Pie Chart */}
          <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
            <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider mb-5">
              Pass vs Fail Distribution
            </h3>
            <div className="w-full h-80 flex flex-col items-center justify-center">
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={passFailChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {passFailChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: '12px', 
                        border: 'none', 
                        fontFamily: 'sans-serif', 
                        fontSize: '11px',
                        fontWeight: '600'
                      }} 
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic dashboard: Activity Log & Starred Students */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Starred/Favorite Students Panel */}
        <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm flex flex-col max-h-[360px]">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
            <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <FiStar className="w-4 h-4 text-amber-500 fill-amber-500/20" />
              <span>Starred Students</span>
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full">
              {favorites.length}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto mt-4 space-y-3">
            {favorites.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-center text-xs text-slate-400 dark:text-slate-500">
                <span>No starred students.</span>
                <span className="text-[10px] mt-0.5 text-slate-350">Star students in the management panel.</span>
              </div>
            ) : (
              favorites.map((favId) => {
                const s = students.find((item) => item.id === favId);
                if (!s) return null;
                return (
                  <div 
                    key={s.id}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 flex items-center justify-center font-bold text-xs text-theme">
                        {s.photo ? (
                          <img src={s.photo} alt={s.name} className="w-full h-full object-cover" />
                        ) : (
                          s.name.charAt(0)
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-800 dark:text-white leading-normal">
                          {s.name}
                        </span>
                        <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500">
                          {s.rollNo} &bull; {s.dept}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate('/students')}
                      className="text-[10px] font-bold text-theme hover:underline"
                    >
                      View
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recent Actions Logs */}
        <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm flex flex-col max-h-[360px]">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
            <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <FiActivity className="w-4 h-4 text-theme" />
              <span>Recent Activity Logs</span>
            </h3>
            <button
              onClick={() => {
                if (window.confirm("Clear activity logs?")) {
                  localStorage.removeItem('sms_activity_log');
                  window.location.reload();
                }
              }}
              className="text-[10px] font-bold text-slate-400 hover:text-slate-650"
            >
              Clear
            </button>
          </div>

          <div className="flex-1 overflow-y-auto mt-4 space-y-3">
            {activityLog.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-center text-xs text-slate-400 dark:text-slate-500">
                No recent actions recorded.
              </div>
            ) : (
              activityLog.slice(0, 6).map((log) => (
                <div 
                  key={log.id} 
                  className="flex items-start gap-2.5 p-2 rounded-lg text-xs"
                >
                  <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-theme shrink-0 mt-1.5" />
                  <div className="flex-1">
                    <p className="text-slate-755 dark:text-slate-300 font-medium leading-normal">
                      {log.details}
                    </p>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 mt-0.5 block font-mono">
                      {new Date(log.timestamp).toLocaleTimeString()} &bull; {new Date(log.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
