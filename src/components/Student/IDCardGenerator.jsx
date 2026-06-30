import React, { useRef } from 'react';
import { FiPhone, FiMail, FiMapPin, FiPrinter } from 'react-icons/fi';

export default function IDCardGenerator({ student }) {
  const printRef = useRef();

  if (!student) return null;

  // Print function specifically for this element
  const handlePrint = () => {
    const printContent = printRef.current.innerHTML;
    const originalContent = document.body.innerHTML;

    // Create a temporary window style for printing
    const style = document.createElement('style');
    style.innerHTML = `
      @media print {
        body { background: white; color: black; }
        .no-print { display: none; }
        .print-card-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }
        .id-card-print {
          border: 2px solid #e2e8f0;
          box-shadow: none !important;
          border-radius: 12px !important;
          width: 320px !important;
          height: 480px !important;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
      }
    `;
    document.head.appendChild(style);
    
    // Perform standard window print
    window.print();
    
    // Remove the style block
    document.head.removeChild(style);
  };

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(
    `SMS-ID: ${student.rollNo}\nName: ${student.name}\nDept: ${student.dept}`
  )}`;

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Visual Card Canvas */}
      <div 
        ref={printRef}
        className="print-card-container"
      >
        <div className="id-card-print w-[320px] h-[480px] bg-slate-55 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col relative font-sans text-slate-800 dark:text-slate-200">
          
          {/* Top colored header with Academy name */}
          <div className="bg-theme text-white py-6 px-4 text-center relative shrink-0">
            {/* Wave overlay design */}
            <div className="absolute inset-0 bg-white/10 [clip-path:polygon(0_0,100%_0,100%_60%,0_100%)]"></div>
            <h3 className="font-extrabold tracking-wide uppercase text-sm relative z-10">
              ACADEMIA UNIVERSITY
            </h3>
            <p className="text-[10px] tracking-widest text-slate-200 uppercase mt-0.5 relative z-10 font-bold">
              STUDENT IDENTIFICATION
            </p>
          </div>

          {/* Photo frame with overlapping circle */}
          <div className="flex flex-col items-center mt-6 shrink-0">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
              {student.photo ? (
                <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-bold text-3xl bg-theme/10 text-theme">
                  {student.name.charAt(0)}
                </div>
              )}
            </div>
          </div>

          {/* Card Body details */}
          <div className="flex-1 px-6 py-4 flex flex-col items-center justify-between text-center mt-2">
            <div>
              <h4 className="font-extrabold text-base tracking-tight text-slate-850 dark:text-white uppercase">
                {student.name}
              </h4>
              <p className="text-[10px] font-bold text-theme uppercase tracking-wider mt-0.5">
                {student.dept}
              </p>
            </div>

            {/* Structured details list */}
            <div className="w-full space-y-2 mt-4 text-left border-t border-b border-slate-100 dark:border-slate-800 py-3 text-xs font-semibold">
              <div className="flex justify-between">
                <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px]">Roll Number</span>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-350">{student.rollNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px]">Class Year</span>
                <span className="text-slate-700 dark:text-slate-350">{student.year} ({student.section})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 dark:text-slate-500 uppercase text-[9px]">Email ID</span>
                <span className="text-slate-700 dark:text-slate-350 truncate max-w-[150px]">{student.email}</span>
              </div>
            </div>

            {/* Bottom Bar: Signature & QR Code */}
            <div className="w-full flex items-center justify-between mt-4">
              {/* QR Code */}
              <div className="w-14 h-14 border border-slate-100 dark:border-slate-800 bg-white p-1 rounded-lg">
                <img src={qrCodeUrl} alt="QR Code" className="w-full h-full" />
              </div>
              {/* Signature placeholder */}
              <div className="text-right">
                <div className="h-6 w-24 border-b border-slate-300 dark:border-slate-700 flex items-end justify-center">
                  <span className="text-[9px] font-mono italic text-slate-500">Registrar</span>
                </div>
                <span className="text-[8px] text-slate-400 uppercase tracking-widest mt-1 block font-bold">
                  AUTHORITY SIGN
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="no-print">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 bg-theme text-white text-sm font-bold rounded-xl shadow-lg hover:bg-theme-hover transition-all duration-200"
        >
          <FiPrinter className="w-4 h-4" />
          <span>Print / Save ID Card</span>
        </button>
      </div>
    </div>
  );
}
