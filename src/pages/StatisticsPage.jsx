import React, { useMemo } from 'react';
import { useStudentContext } from '../context/StudentContext';
import { getStats, calculateGrade, calculatePassStatus, calculateRanks } from '../utils/statisticsHelper';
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
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { FiTrendingUp, FiAward, FiCheckCircle, FiActivity, FiBriefcase } from 'react-icons/fi';

export default function StatisticsPage() {
  const { students, themeColor } = useStudentContext();

  const stats = useMemo(() => getStats(students), [students]);
  const rankedStudents = useMemo(() => calculateRanks(students), [students]);

  // Chart 1: Grade Distribution
  const gradeChartData = useMemo(() => {
    const grades = { 'A+': 0, 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'F': 0 };
    students.forEach((s) => {
      const g = calculateGrade(s.marks);
      grades[g] = (grades[g] || 0) + 1;
    });
    return Object.entries(grades).map(([name, value]) => ({ name, value }));
  }, [students]);

  // Chart 2: Gender Distribution
  const genderChartData = useMemo(() => {
    const genders = { 'Male': 0, 'Female': 0, 'Other': 0 };
    students.forEach((s) => {
      genders[s.gender] = (genders[s.gender] || 0) + 1;
    });
    return Object.entries(genders)
      .map(([name, value]) => ({ name, value }))
      .filter((item) => item.value > 0);
  }, [students]);

  // Chart 3: Marks Distribution curve
  const marksChartData = useMemo(() => {
    return [...students]
      .sort((a, b) => Number(a.marks) - Number(b.marks)) // sort ascending to show growth curve
      .map((s) => ({
        name: s.name,
        rollNo: s.rollNo,
        marks: Number(s.marks),
      }));
  }, [students]);

  // Table breakdown by Department
  const departmentBreakdown = useMemo(() => {
    const depts = {};
    students.forEach((s) => {
      if (!depts[s.dept]) {
        depts[s.dept] = { total: 0, sum: 0, passed: 0 };
      }
      depts[s.dept].total++;
      depts[s.dept].sum += Number(s.marks);
      if (Number(s.marks) >= 50) depts[s.dept].passed++;
    });

    return Object.entries(depts).map(([name, data]) => ({
      name,
      count: data.total,
      avg: Number((data.sum / data.total).toFixed(1)),
      passRate: Number(((data.passed / data.total) * 100).toFixed(1)),
    }));
  }, [students]);

  // Accent theme color colors
  const themeColorsMap = {
    blue: { main: '#3b82f6', light: 'rgba(59, 130, 246, 0.2)' },
    indigo: { main: '#6366f1', light: 'rgba(99, 102, 241, 0.2)' },
    emerald: { main: '#10b981', light: 'rgba(16, 185, 129, 0.2)' },
    rose: { main: '#f43f5e', light: 'rgba(244, 63, 94, 0.2)' },
    amber: { main: '#f59e0b', light: 'rgba(245, 158, 11, 0.2)' },
  };

  const colors = themeColorsMap[themeColor] || themeColorsMap.blue;

  const genderColors = ['#3b82f6', '#f43f5e', '#64748b'];

  if (students.length === 0) {
    return (
      <div className="space-y-6 animate-fade-in text-center py-20 border border-slate-200 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900">
        <FiActivity className="w-12 h-12 text-slate-350 dark:text-slate-650 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No Statistical Insights Available</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mx-auto mt-1">
          Add student records inside the student registry panel to compile grade, marks, and gender distributions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title */}
      <div>
        <h1 className="text-xl font-extrabold text-slate-850 dark:text-white tracking-tight flex items-center gap-2">
          <FiTrendingUp className="w-5 h-5 text-theme" />
          <span>Academic Analytics & Insights</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Graphical analysis of student grades, mark distributions, gender breakdown, and department stats.
        </p>
      </div>

      {/* Grade and Gender breakdown graphs row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Distribution */}
        <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
          <h3 className="text-sm font-black text-slate-850 dark:text-white uppercase tracking-wider mb-5">
            Grade Distribution (A+ to F)
          </h3>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={600} />
                <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} />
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
                <Bar dataKey="value" fill={colors.main} radius={[8, 8, 0, 0]} barSize={35} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gender Distribution */}
        <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
          <h3 className="text-sm font-black text-slate-850 dark:text-white uppercase tracking-wider mb-5">
            Gender Demographics
          </h3>
          <div className="w-full h-72 flex flex-col items-center justify-center">
            <div className="w-full h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genderChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {genderChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={genderColors[index % genderColors.length]} />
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

      {/* Marks Distribution curve area chart */}
      <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
        <h3 className="text-sm font-black text-slate-850 dark:text-white uppercase tracking-wider mb-5">
          Student Marks Distribution Curve
        </h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={marksChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMarks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors.main} stopOpacity={0.4}/>
                  <stop offset="95%" stopColor={colors.main} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="rollNo" stroke="#94a3b8" fontSize={9} fontWeight={600} />
              <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} domain={[0, 100]} />
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg text-xs font-semibold">
                        <p className="text-slate-800 dark:text-white">{data.name}</p>
                        <p className="text-slate-450 font-mono mt-0.5">Roll: {data.rollNo}</p>
                        <p className="text-theme font-bold font-mono mt-1">Marks: {data.marks}%</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area type="monotone" dataKey="marks" stroke={colors.main} strokeWidth={3} fillOpacity={1} fill="url(#colorMarks)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Breakdown table breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Department performance grid */}
        <div className="xl:col-span-2 p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
          <h3 className="text-sm font-black text-slate-850 dark:text-white uppercase tracking-wider mb-5 flex items-center gap-1.5">
            <FiBriefcase className="w-4 h-4 text-theme" />
            <span>Departmental Summary & Pass Rates</span>
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-semibold font-sans">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-850 pb-3 text-slate-400 dark:text-slate-500 uppercase tracking-widest text-[9px]">
                  <th className="py-2.5">Department Name</th>
                  <th className="py-2.5 text-center">Student Intake</th>
                  <th className="py-2.5 text-center">Avg Score</th>
                  <th className="py-2.5 text-right">Pass Percentage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40 text-slate-700 dark:text-slate-350 text-[13px]">
                {departmentBreakdown.map((d) => (
                  <tr key={d.name}>
                    <td className="py-3 font-semibold text-slate-800 dark:text-white">{d.name}</td>
                    <td className="py-3 text-center font-mono">{d.count}</td>
                    <td className="py-3 text-center font-mono">{d.avg}</td>
                    <td className="py-3 text-right">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold font-mono ${
                        d.passRate >= 75 
                          ? 'bg-emerald-100 dark:bg-emerald-950/20 text-emerald-600'
                          : d.passRate >= 50
                          ? 'bg-blue-100 dark:bg-blue-950/20 text-blue-600'
                          : 'bg-rose-100 dark:bg-rose-950/20 text-rose-600'
                      }`}>
                        {d.passRate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dynamic Class Toppers list card */}
        <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm flex flex-col max-h-[350px]">
          <div className="pb-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
            <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <FiAward className="w-4 h-4 text-amber-500" />
              <span>Honor Roll & Toppers</span>
            </h3>
          </div>
          
          <div className="flex-1 overflow-y-auto mt-4 space-y-3">
            {rankedStudents.slice(0, 5).map((s) => (
              <div 
                key={s.id}
                className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center font-bold text-xs text-theme shrink-0">
                    {s.photo ? (
                      <img src={s.photo} alt={s.name} className="w-full h-full object-cover" />
                    ) : (
                      s.name.charAt(0)
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-800 dark:text-white leading-normal truncate max-w-[120px]">
                      {s.name}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">
                      Rank #{s.rank} &bull; Marks: {s.marks}
                    </span>
                  </div>
                </div>
                {s.rank === 1 ? (
                  <span className="text-xs px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded font-bold uppercase tracking-wider">
                    Topper 👑
                  </span>
                ) : (
                  <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded font-semibold">
                    GPA {(s.marks / 25).toFixed(1)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
