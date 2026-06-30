import React, { useState } from 'react';
import Modal from '../Common/Modal';
import IDCardGenerator from './IDCardGenerator';
import ReportCard from './ReportCard';
import { calculateGrade, calculateGPA, calculatePassStatus } from '../../utils/statisticsHelper';
import { 
  FiUser, 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiCalendar, 
  FiAward, 
  FiBookOpen, 
  FiClock,
  FiFileText,
  FiCreditCard
} from 'react-icons/fi';

export default function StudentProfileModal({ student, isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('profile'); // tabs: profile, idcard, reportcard

  if (!student) return null;

  const grade = calculateGrade(student.marks);
  const gpa = calculateGPA(student.marks).toFixed(2);
  const status = calculatePassStatus(student.marks);

  const tabs = [
    { id: 'profile', name: 'Profile Details', icon: FiUser },
    { id: 'idcard', name: 'Student ID Card', icon: FiCreditCard },
    { id: 'reportcard', name: 'Report Card / GPA', icon: FiFileText },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${student.name}'s Academic Dashboard`}
      size={activeTab === 'reportcard' ? 'lg' : 'md'}
    >
      {/* Tab Switcher Headers */}
      <div className="flex border-b border-slate-100 dark:border-slate-800 mb-6 gap-2 no-print">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-all duration-200 ${
                isActive
                  ? 'border-theme text-theme'
                  : 'border-transparent text-slate-550 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="w-full">
        {/* TAB 1: Profile Details */}
        {activeTab === 'profile' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header info card */}
            <div className="flex flex-col sm:flex-row items-center gap-5 p-5 rounded-2xl bg-gradient-to-r from-theme/10 to-transparent border border-theme/10">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-theme bg-white dark:bg-slate-950 flex items-center justify-center shrink-0 shadow-lg">
                {student.photo ? (
                  <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-bold text-3xl bg-theme/10 text-theme">
                    {student.name.charAt(0)}
                  </div>
                )}
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">
                  {student.name}
                </h3>
                <p className="text-xs font-bold text-theme uppercase tracking-wider mt-0.5">
                  {student.dept}
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-4 mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    Roll: {student.rollNo}
                  </span>
                  <span>
                    Year: {student.year} ({student.section})
                  </span>
                </div>
              </div>
            </div>

            {/* Information Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Personal Details */}
              <div className="p-4 rounded-2xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
                <h4 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <FiUser className="w-3.5 h-3.5 text-theme" />
                  <span>Personal Details</span>
                </h4>
                <div className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Gender</span>
                    <span>{student.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date of Birth</span>
                    <span className="font-mono">{student.dob}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status</span>
                    <span className={`font-bold ${status === 'Pass' ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="p-4 rounded-2xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
                <h4 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <FiPhone className="w-3.5 h-3.5 text-theme" />
                  <span>Contact Information</span>
                </h4>
                <div className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-350">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Email ID</span>
                    <span className="truncate max-w-[170px]">{student.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Phone No</span>
                    <span className="font-mono">{student.phone}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-400">Address</span>
                    <span className="text-slate-650 dark:text-slate-350 line-clamp-2 mt-0.5 leading-normal">
                      {student.address}
                    </span>
                  </div>
                </div>
              </div>

              {/* Academic Details Summary Card */}
              <div className="md:col-span-2 p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
                <h4 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                  <FiAward className="w-3.5 h-3.5 text-theme" />
                  <span>Academic Standing Summary</span>
                </h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">MARKS OBTAINED</span>
                    <span className="block text-lg font-black text-slate-900 dark:text-white font-mono mt-1">
                      {student.marks} / 100
                    </span>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">GPA VALUE</span>
                    <span className="block text-lg font-black text-slate-900 dark:text-white font-mono mt-1">
                      {gpa}
                    </span>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">LETTER GRADE</span>
                    <span className={`block text-lg font-black mt-1 ${
                      grade.startsWith('A') 
                        ? 'text-emerald-500'
                        : grade === 'B' || grade === 'C'
                        ? 'text-blue-500'
                        : grade === 'D'
                        ? 'text-amber-500'
                        : 'text-rose-500'
                    }`}>
                      {grade}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Student ID Card */}
        {activeTab === 'idcard' && (
          <div className="py-4 animate-fade-in flex items-center justify-center">
            <IDCardGenerator student={student} />
          </div>
        )}

        {/* TAB 3: Report Card */}
        {activeTab === 'reportcard' && (
          <div className="py-4 animate-fade-in">
            <ReportCard student={student} />
          </div>
        )}
      </div>
    </Modal>
  );
}
