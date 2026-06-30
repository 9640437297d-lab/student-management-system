import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const StudentContext = createContext();

const initialMockStudents = [
  {
    id: 'mock-1',
    rollNo: 'S101',
    name: 'Aditi Sharma',
    dept: 'Computer Science',
    year: '3rd Year',
    section: 'A',
    email: 'aditi.sharma@example.com',
    phone: '9876543210',
    gender: 'Female',
    dob: '2005-04-12',
    address: '123 Tech Park, Whitefield, Bangalore',
    marks: 92,
    photo: null,
  },
  {
    id: 'mock-2',
    rollNo: 'S102',
    name: 'Rohan Verma',
    dept: 'Information Technology',
    year: '4th Year',
    section: 'B',
    email: 'rohan.verma@example.com',
    phone: '9876543211',
    gender: 'Male',
    dob: '2004-09-21',
    address: '456 Silicon Valley, Hinjewadi, Pune',
    marks: 85,
    photo: null,
  },
  {
    id: 'mock-3',
    rollNo: 'S103',
    name: 'Priya Patel',
    dept: 'Electronics',
    year: '2nd Year',
    section: 'A',
    email: 'priya.patel@example.com',
    phone: '9876543212',
    gender: 'Female',
    dob: '2006-01-15',
    address: '789 Circuit Lane, Andheri, Mumbai',
    marks: 78,
    photo: null,
  },
  {
    id: 'mock-4',
    rollNo: 'S104',
    name: 'Vikram Singh',
    dept: 'Mechanical',
    year: '1st Year',
    section: 'C',
    email: 'vikram.singh@example.com',
    phone: '9876543213',
    gender: 'Male',
    dob: '2007-11-05',
    address: '101 Gear Road, Dwarka, Delhi',
    marks: 45,
    photo: null,
  },
  {
    id: 'mock-5',
    rollNo: 'S105',
    name: 'Sneha Reddy',
    dept: 'Computer Science',
    year: '3rd Year',
    section: 'B',
    email: 'sneha.reddy@example.com',
    phone: '9876543214',
    gender: 'Female',
    dob: '2005-08-30',
    address: '202 Code Boulevard, Gachibowli, Hyderabad',
    marks: 98,
    photo: null,
  },
  {
    id: 'mock-6',
    rollNo: 'S106',
    name: 'Amit Das',
    dept: 'Civil',
    year: '4th Year',
    section: 'A',
    email: 'amit.das@example.com',
    phone: '9876543215',
    gender: 'Male',
    dob: '2004-03-25',
    address: '303 Brick Street, Salt Lake, Kolkata',
    marks: 62,
    photo: null,
  },
  {
    id: 'mock-7',
    rollNo: 'S107',
    name: 'Divya Nair',
    dept: 'Electrical',
    year: '2nd Year',
    section: 'B',
    email: 'divya.nair@example.com',
    phone: '9876543216',
    gender: 'Female',
    dob: '2006-07-18',
    address: '404 Power Grid, Adyar, Chennai',
    marks: 71,
    photo: null,
  },
];

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useLocalStorage('sms_students', initialMockStudents);
  const [theme, setTheme] = useLocalStorage('sms_theme', 'light');
  const [themeColor, setThemeColor] = useLocalStorage('sms_theme_color', 'blue');
  const [favorites, setFavorites] = useLocalStorage('sms_favorites', []);
  const [activityLog, setActivityLog] = useLocalStorage('sms_activity_log', [
    {
      id: 'act-init',
      type: 'system',
      details: 'System initialized with mock student details.',
      timestamp: new Date().toISOString(),
    },
  ]);

  const [toasts, setToasts] = useState([]);
  const [lastDeletedStudent, setLastDeletedStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  // Apply dark mode class to document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Apply theme color classes to body
  useEffect(() => {
    const body = window.document.body;
    body.className = body.className.replace(/theme-\w+/g, '');
    body.classList.add(`theme-${themeColor}`);
  }, [themeColor]);

  // Toast controls
  const showToast = (message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Automatically dismiss after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Activity Logger
  const addActivity = (type, details) => {
    const newActivity = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      details,
      timestamp: new Date().toISOString(),
    };
    setActivityLog((prev) => [newActivity, ...prev].slice(0, 100)); // Keep last 100 activities
  };

  // Student CRUD Operations
  const addStudent = (student) => {
    setLoading(true);
    // Simulate minor API network latency for realistic loader
    setTimeout(() => {
      const newStudent = {
        ...student,
        id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
      };
      setStudents((prev) => [newStudent, ...prev]);
      addActivity('add', `Added student "${student.name}" (Roll: ${student.rollNo})`);
      showToast(`Student "${student.name}" added successfully!`, 'success');
      setLoading(false);
    }, 600);
  };

  const updateStudent = (id, updatedDetails) => {
    setLoading(true);
    setTimeout(() => {
      setStudents((prev) =>
        prev.map((student) => (student.id === id ? { ...student, ...updatedDetails } : student))
      );
      addActivity('edit', `Updated student "${updatedDetails.name}" (Roll: ${updatedDetails.rollNo})`);
      showToast(`Student "${updatedDetails.name}" details updated!`, 'success');
      setLoading(false);
    }, 600);
  };

  const deleteStudent = (id) => {
    setLoading(true);
    setTimeout(() => {
      const studentToDelete = students.find((s) => s.id === id);
      if (studentToDelete) {
        setLastDeletedStudent(studentToDelete);
        setStudents((prev) => prev.filter((s) => s.id !== id));
        
        // Remove from favorites if it exists
        if (favorites.includes(id)) {
          setFavorites((prev) => prev.filter((favId) => favId !== id));
        }

        addActivity('delete', `Deleted student "${studentToDelete.name}" (Roll: ${studentToDelete.rollNo})`);
        showToast(
          <span>
            Student deleted.{' '}
            <button
              onClick={() => undoDelete(studentToDelete)}
              className="underline font-bold hover:text-white"
            >
              Undo
            </button>
          </span>,
          'warning'
        );
      }
      setLoading(false);
    }, 500);
  };

  const undoDelete = (student) => {
    if (student) {
      setStudents((prev) => [student, ...prev]);
      setLastDeletedStudent(null);
      addActivity('undo', `Restored student "${student.name}" (Roll: ${student.rollNo})`);
      showToast(`Restored student "${student.name}"!`, 'success');
    }
  };

  const bulkDelete = (ids) => {
    setLoading(true);
    setTimeout(() => {
      const deletedCount = ids.length;
      setStudents((prev) => prev.filter((s) => !ids.includes(s.id)));
      setFavorites((prev) => prev.filter((favId) => !ids.includes(favId)));
      addActivity('bulk_delete', `Bulk deleted ${deletedCount} students`);
      showToast(`Successfully deleted ${deletedCount} students!`, 'success');
      setLoading(false);
    }, 600);
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const isFav = prev.includes(id);
      const updated = isFav ? prev.filter((favId) => favId !== id) : [...prev, id];
      const student = students.find((s) => s.id === id);
      if (student) {
        addActivity(
          'favorite',
          isFav ? `Removed "${student.name}" from favorites` : `Added "${student.name}" to favorites`
        );
      }
      return updated;
    });
  };

  const importStudents = (importedList) => {
    setLoading(true);
    setTimeout(() => {
      // Avoid duplicate roll numbers
      const existingRolls = new Set(students.map((s) => s.rollNo.toUpperCase()));
      const uniqueImports = [];
      const duplicateCount = 0;

      importedList.forEach((s) => {
        if (!existingRolls.has(s.rollNo.toUpperCase())) {
          uniqueImports.push(s);
          existingRolls.add(s.rollNo.toUpperCase());
        }
      });

      if (uniqueImports.length > 0) {
        setStudents((prev) => [...uniqueImports, ...prev]);
        addActivity('import', `Imported ${uniqueImports.length} students from CSV`);
        showToast(`Successfully imported ${uniqueImports.length} students!`, 'success');
      } else {
        showToast('No new unique students were imported.', 'info');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        favorites,
        activityLog,
        theme,
        setTheme,
        themeColor,
        setThemeColor,
        toasts,
        showToast,
        removeToast,
        loading,
        setLoading,
        addStudent,
        updateStudent,
        deleteStudent,
        bulkDelete,
        toggleFavorite,
        importStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudentContext = () => useContext(StudentContext);
