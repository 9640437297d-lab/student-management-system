import React, { useState, useRef } from 'react';
import { useStudentContext } from '../context/StudentContext';
import { exportStudentsToCSV, parseCSV } from '../utils/csvHelper';
import StudentTable from '../components/Student/StudentTable';
import StudentForm from '../components/Student/StudentForm';
import StudentProfileModal from '../components/Student/StudentProfileModal';
import Modal from '../components/Common/Modal';
import { 
  FiPlus, 
  FiDownload, 
  FiUpload, 
  FiDatabase,
  FiHelpCircle
} from 'react-icons/fi';

export default function StudentManagementPage() {
  const { students, importStudents, showToast } = useStudentContext();
  const fileInputRef = useRef();

  // Modals state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);
  
  const [profileStudent, setProfileStudent] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileInitialTab, setProfileInitialTab] = useState('profile');

  // CSV Import trigger
  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const csvText = event.target.result;
          const parsedData = parseCSV(csvText);
          if (parsedData.length > 0) {
            importStudents(parsedData);
          } else {
            showToast('Failed to parse CSV. Verify column headers and contents.', 'error');
          }
        } catch (error) {
          showToast('An error occurred while importing CSV.', 'error');
        }
      };
      reader.readAsText(file);
      // Reset input value to allow uploading same file again
      e.target.value = '';
    }
  };

  // CSV Export trigger
  const handleExportClick = () => {
    if (students.length === 0) {
      showToast('No student data available to export.', 'info');
      return;
    }
    exportStudentsToCSV(students);
    showToast('Students data exported to CSV successfully!', 'success');
  };

  // Table edit trigger
  const handleEditStudent = (student) => {
    setStudentToEdit(student);
    setIsFormOpen(true);
  };

  // Table view trigger
  const handleViewStudent = (student) => {
    setProfileStudent(student);
    setProfileInitialTab('profile');
    setIsProfileOpen(true);
  };

  // Table ID card trigger
  const handleShowIDCard = (student) => {
    setProfileStudent(student);
    setProfileInitialTab('idcard');
    setIsProfileOpen(true);
  };

  // Add student trigger
  const handleAddClick = () => {
    setStudentToEdit(null);
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title & Action Buttons Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-extrabold text-slate-850 dark:text-white tracking-tight flex items-center gap-2">
            <FiDatabase className="w-5 h-5 text-theme" />
            <span>Student Registry</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Add new registrations, edit records, view report cards, and import/export details via CSV.
          </p>
        </div>

        {/* Action Panel */}
        <div className="flex flex-wrap items-center gap-2">
          {/* CSV Import */}
          <button
            onClick={handleImportClick}
            className="flex items-center gap-1.5 px-3 py-2 border border-slate-250 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl transition-all"
            title="Import students from CSV"
          >
            <FiUpload className="w-4 h-4 text-theme" />
            <span className="hidden sm:inline">Import CSV</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv"
            className="hidden"
          />

          {/* CSV Export */}
          <button
            onClick={handleExportClick}
            className="flex items-center gap-1.5 px-3 py-2 border border-slate-250 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl transition-all"
            title="Export students to CSV"
          >
            <FiDownload className="w-4 h-4 text-theme" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>

          {/* Add Student Trigger */}
          <button
            onClick={handleAddClick}
            className="flex items-center gap-1.5 px-4 py-2 bg-theme text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg hover:bg-theme-hover transition-all duration-200"
          >
            <FiPlus className="w-4 h-4" />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {/* Main Student Registry Table */}
      <div className="p-6 rounded-3xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <StudentTable
          onEdit={handleEditStudent}
          onView={handleViewStudent}
          onShowID={handleShowIDCard}
        />
      </div>

      {/* Add / Edit Form Dialog Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={studentToEdit ? 'Modify Student Profile Details' : 'Register New Student'}
        size="md"
      >
        <StudentForm
          studentToEdit={studentToEdit}
          onSubmitSuccess={() => setIsFormOpen(false)}
        />
      </Modal>

      {/* Student Unified Details Profile Modal (handles Profile, ID Card & Report Card tabs) */}
      {isProfileOpen && (
        <StudentProfileModal
          student={profileStudent}
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
        />
      )}
    </div>
  );
}
