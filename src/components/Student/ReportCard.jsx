import React, { useRef, useMemo } from 'react';
import { useStudentContext } from '../../context/StudentContext';
import { calculateGrade, calculateGPA, calculatePassStatus, calculateRanks } from '../../utils/statisticsHelper';
import { FiPrinter, FiDownload, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';

export default function ReportCard({ student }) {
  const { students } = useStudentContext();
  const printRef = useRef();

  // Find rank dynamically
  const rankedStudents = useMemo(() => calculateRanks(students), [students]);
  const rankedStudent = useMemo(() => {
    return rankedStudents.find((s) => s.id === student.id) || student;
  }, [rankedStudents, student]);

  if (!student) return null;

  // Subjects generator based on Department
  const getSubjects = (dept, baseMarks) => {
    const defaultSubjects = [
      'Core Subject I',
      'Core Subject II',
      'Advanced Elective I',
      'Engineering Mathematics',
      'Laboratory Experimentation'
    ];

    const deptSubjects = {
      'Computer Science': [
        'Data Structures & Algorithms',
        'Database Management Systems',
        'Web Development Tech',
        'Operating Systems',
        'CS Laboratory Practicum'
      ],
      'Information Technology': [
        'Software Engineering',
        'Computer Networking Systems',
        'Cloud Computing Architectures',
        'Internet of Things (IoT)',
        'IT Lab Practicum'
      ],
      'Electronics': [
        'Analog & Digital Circuits',
        'Microprocessor Architectures',
        'Signals & Linear Systems',
        'Embedded Design Tech',
        'ECE Lab Practicum'
      ],
      'Electrical': [
        'Power Systems Transmission',
        'Control Systems Engineering',
        'Electrical Machines Design',
        'Electromagnetic Theory',
        'EE Lab Practicum'
      ],
      'Mechanical': [
        'Applied Thermodynamics',
        'Fluid Mechanics & Machinery',
        'Theory of Machines',
        'CAD/CAM Engineering',
        'ME Lab Practicum'
      ],
      'Civil': [
        'Structural Mechanics',
        'Geotechnical Engineering',
        'Hydraulics & Water Resources',
        'Surveying & Map Designing',
        'CE Lab Practicum'
      ]
    };

    const subjectsList = deptSubjects[dept] || defaultSubjects;
    
    // Distribute marks pseudo-randomly around the base marks
    // ensuring they stay in [0, 100] range
    const variation = [-3, 2, -1, 4, -2];
    return subjectsList.map((subject, index) => {
      let mark = Number(baseMarks) + variation[index];
      mark = Math.max(0, Math.min(100, mark));
      return {
        name: subject,
        maxMarks: 100,
        marksObtained: mark,
        grade: calculateGrade(mark),
        gpa: calculateGPA(mark).toFixed(1),
      };
    });
  };

  const subjects = useMemo(() => getSubjects(student.dept, student.marks), [student.dept, student.marks]);
  
  // Total marks and percentage calculations
  const totalMaxMarks = subjects.length * 100;
  const totalObtainedMarks = subjects.reduce((acc, curr) => acc + curr.marksObtained, 0);
  const percentage = (totalObtainedMarks / totalMaxMarks) * 100;
  
  const gpa = calculateGPA(student.marks).toFixed(2);
  const status = calculatePassStatus(student.marks);
  const overallGrade = calculateGrade(student.marks);

  // Mock attendance percentage based on marks
  const attendance = useMemo(() => {
    // Standard attendance helper
    const seed = student.rollNo.charCodeAt(student.rollNo.length - 1) || 5;
    const baseAtt = 75 + (seed % 20); // 75% to 95%
    return `${baseAtt.toFixed(1)}%`;
  }, [student.rollNo]);

  // Generate QR Code URL
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(
    `Academia Verification\nRoll: ${student.rollNo}\nName: ${student.name}\nMarks: ${student.marks}\nGPA: ${gpa}\nStatus: ${status}`
  )}`;

  // Print function
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Report Card Frame */}
      <div 
        ref={printRef}
        className="w-full max-w-[800px] p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl font-sans text-slate-800 dark:text-slate-200 print:border-none print:shadow-none"
      >
        {/* Printable CSS Hook */}
        <style dangerouslySetInnerHTML={{__html: `
          @media print {
            body * {
              visibility: hidden;
            }
            .print-area, .print-area * {
              visibility: visible;
            }
            .print-area {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              padding: 0px !important;
              margin: 0px !important;
              color: black !important;
              background: white !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .no-print {
              display: none !important;
            }
          }
        `}} />

        <div className="print-area space-y-6">
          {/* Header section */}
          <div className="flex flex-col sm:flex-row items-center justify-between border-b-2 border-theme pb-5 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-theme text-white flex items-center justify-center font-extrabold text-2xl">
                A
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-lg font-black tracking-tight text-slate-900 dark:text-white uppercase">
                  ACADEMIA UNIVERSITY
                </h2>
                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  Official Academic Transcript & Statement of Marks
                </p>
              </div>
            </div>
            
            <div className="text-center sm:text-right shrink-0">
              <div className="inline-block px-3 py-1 bg-theme/10 text-theme text-xs font-bold rounded-lg uppercase tracking-wider">
                Transcript of Records
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-semibold">
                Date issued: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Student Profile Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/60 text-xs font-semibold">
            <div>
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Student Name</span>
              <span className="text-slate-850 dark:text-white uppercase font-bold">{student.name}</span>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Roll Number</span>
              <span className="text-slate-850 dark:text-white font-mono font-bold">{student.rollNo}</span>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Department</span>
              <span className="text-slate-850 dark:text-white">{student.dept}</span>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Class / Year</span>
              <span className="text-slate-850 dark:text-white">{student.year} ({student.section})</span>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">DOB</span>
              <span className="text-slate-850 dark:text-white font-mono">{student.dob}</span>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Attendance Rate</span>
              <span className="text-slate-850 dark:text-white font-mono">{attendance}</span>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Class Ranking</span>
              <span className="text-theme font-bold font-mono">#{rankedStudent.rank} of {students.length}</span>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Result Status</span>
              <span className={`font-bold flex items-center gap-1 ${
                status === 'Pass' ? 'text-emerald-500' : 'text-rose-500'
              }`}>
                {status === 'Pass' ? (
                  <FiCheckCircle className="w-3.5 h-3.5 fill-emerald-500/10" />
                ) : (
                  <FiAlertTriangle className="w-3.5 h-3.5 fill-rose-500/10" />
                )}
                {status}
              </span>
            </div>
          </div>

          {/* Marks & Subject Breakdown Table */}
          <div className="overflow-hidden border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-250 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
                  <th className="py-3 px-4">Subject Course</th>
                  <th className="py-3 px-4 text-center">Max Marks</th>
                  <th className="py-3 px-4 text-center">Marks Obtained</th>
                  <th className="py-3 px-4 text-center">Grade Point</th>
                  <th className="py-3 px-4 text-center">Letter Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {subjects.map((sub, index) => (
                  <tr key={index}>
                    <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-200">{sub.name}</td>
                    <td className="py-3.5 px-4 text-center font-mono text-slate-500">100</td>
                    <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-800 dark:text-slate-200">
                      {sub.marksObtained}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono text-slate-600 dark:text-slate-400">{sub.gpa}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded font-extrabold ${
                        sub.grade.startsWith('A') 
                          ? 'text-emerald-500 bg-emerald-500/10'
                          : sub.grade === 'B' || sub.grade === 'C'
                          ? 'text-blue-500 bg-blue-500/10'
                          : sub.grade === 'D'
                          ? 'text-amber-500 bg-amber-500/10'
                          : 'text-rose-500 bg-rose-500/10'
                      }`}>
                        {sub.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Performance Summary Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="p-3 border border-slate-150 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 text-center">
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Sum of Marks</span>
              <span className="text-sm font-black text-slate-800 dark:text-white font-mono mt-0.5 block">
                {totalObtainedMarks} / {totalMaxMarks}
              </span>
            </div>
            <div className="p-3 border border-slate-150 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 text-center">
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Percentage</span>
              <span className="text-sm font-black text-slate-800 dark:text-white font-mono mt-0.5 block">
                {percentage.toFixed(1)}%
              </span>
            </div>
            <div className="p-3 border border-slate-150 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 text-center">
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Overall GPA</span>
              <span className="text-sm font-black text-slate-800 dark:text-white font-mono mt-0.5 block">
                {gpa}
              </span>
            </div>
            <div className="p-3 border border-slate-150 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 text-center">
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Overall Grade</span>
              <span className="text-sm font-black text-slate-800 dark:text-white font-mono mt-0.5 block">
                {overallGrade}
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1 p-3 border border-slate-150 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 text-center">
              <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px] block">Grade Status</span>
              <span className={`text-sm font-black mt-0.5 block ${
                status === 'Pass' ? 'text-emerald-500' : 'text-rose-500'
              }`}>
                {status.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Footer Signature & Verification QR */}
          <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-6 gap-6">
            {/* QR verification */}
            <div className="flex items-center gap-3">
              <div className="w-20 h-20 bg-white p-1 border border-slate-150 dark:border-slate-800 rounded-lg shadow-sm">
                <img src={qrCodeUrl} alt="Verification QR Code" className="w-full h-full" />
              </div>
              <div className="text-center sm:text-left">
                <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase block tracking-wider">
                  Academic Verification
                </span>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-sans mt-0.5 max-w-[200px] leading-relaxed">
                  Scan this QR code to authenticate the academic records and transcript results on our official server.
                </p>
              </div>
            </div>

            {/* Signatures */}
            <div className="flex gap-8 text-center text-[10px] font-semibold text-slate-400 dark:text-slate-500 mt-2">
              <div>
                <div className="h-9 w-28 border-b border-slate-350 dark:border-slate-700 flex items-end justify-center pb-1">
                  <span className="font-mono italic text-[9px]">Class Mentor</span>
                </div>
                <span className="mt-1 block font-bold text-slate-400">CLASS TUTOR</span>
              </div>
              <div>
                <div className="h-9 w-28 border-b border-slate-350 dark:border-slate-700 flex items-end justify-center pb-1">
                  <span className="font-mono italic text-[9px]">Head of Department</span>
                </div>
                <span className="mt-1 block font-bold text-slate-400">HOD SIGN</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action triggers */}
      <div className="no-print flex gap-4">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 bg-theme text-white text-sm font-bold rounded-xl shadow-lg hover:bg-theme-hover transition-all duration-200 animate-pulse-slow"
        >
          <FiPrinter className="w-4 h-4" />
          <span>Print / Export PDF Report Card</span>
        </button>
      </div>
    </div>
  );
}
