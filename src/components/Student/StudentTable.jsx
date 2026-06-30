import React, { useState, useMemo } from 'react';
import { useStudentContext } from '../../context/StudentContext';
import { calculateGrade, calculatePassStatus, calculateRanks, isTopper } from '../../utils/statisticsHelper';
import { 
  FiSearch, 
  FiTrash2, 
  FiEdit3, 
  FiEye, 
  FiStar, 
  FiCheckSquare, 
  FiSquare, 
  FiAward,
  FiChevronLeft,
  FiChevronRight,
  FiInfo
} from 'react-icons/fi';

export default function StudentTable({ onEdit, onView, onShowID }) {
  const { 
    students, 
    favorites, 
    toggleFavorite, 
    deleteStudent, 
    bulkDelete 
  } = useStudentContext();

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filters, setFilters] = useState({
    dept: '',
    year: '',
    section: '',
    gender: '',
    result: '', // Pass or Fail
  });

  // Sorting State
  const [sortConfig, setSortConfig] = useState({
    key: 'name',
    direction: 'ascending',
  });

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Bulk Selection State
  const [selectedIds, setSelectedIds] = useState([]);

  // Calculate ranks
  const rankedStudents = useMemo(() => calculateRanks(students), [students]);

  // Handle sorting request
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Reset page when search or filters change
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
    setShowSuggestions(value.trim().length > 0);
  };

  // Search suggestions logic
  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return students
      .filter((s) => s.name.toLowerCase().includes(query) || s.rollNo.toLowerCase().includes(query))
      .slice(0, 5);
  }, [students, searchQuery]);

  // Filtering + Searching logic
  const processedStudents = useMemo(() => {
    return rankedStudents
      .filter((student) => {
        // Search filter
        const matchSearch =
          student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          student.rollNo.toLowerCase().includes(searchQuery.toLowerCase());

        // Department filter
        const matchDept = !filters.dept || student.dept === filters.dept;
        // Year filter
        const matchYear = !filters.year || student.year === filters.year;
        // Section filter
        const matchSec = !filters.section || student.section === filters.section;
        // Gender filter
        const matchGender = !filters.gender || student.gender === filters.gender;
        // Result filter (Pass/Fail)
        const status = calculatePassStatus(student.marks);
        const matchResult = !filters.result || status === filters.result;

        return matchSearch && matchDept && matchYear && matchSec && matchGender && matchResult;
      })
      .sort((a, b) => {
        // Sorting logic
        if (sortConfig.key) {
          let aValue = a[sortConfig.key];
          let bValue = b[sortConfig.key];

          // Normalize values for sorting
          if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
          }
          if (sortConfig.key === 'marks') {
            aValue = Number(aValue);
            bValue = Number(bValue);
          }

          if (aValue < bValue) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
          }
          if (aValue > bValue) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
          }
        }
        return 0;
      });
  }, [rankedStudents, searchQuery, filters, sortConfig]);

  // Pagination calculation
  const totalItems = processedStudents.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return processedStudents.slice(startIndex, startIndex + pageSize);
  }, [processedStudents, currentPage, pageSize]);

  // Checkbox functions
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const idsOnPage = paginatedStudents.map((s) => s.id);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...idsOnPage])));
    } else {
      const idsOnPage = paginatedStudents.map((s) => s.id);
      setSelectedIds((prev) => prev.filter((id) => !idsOnPage.includes(id)));
    }
  };

  const handleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isAllOnPageSelected = useMemo(() => {
    if (paginatedStudents.length === 0) return false;
    return paginatedStudents.every((s) => selectedIds.includes(s.id));
  }, [paginatedStudents, selectedIds]);

  // Delete Confirmation Dialog
  const handleDeleteClick = (id, name) => {
    if (window.confirm(`Are you sure you want to delete student "${name}"?`)) {
      deleteStudent(id);
      // Remove from selected list
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    }
  };

  // Bulk Delete Action
  const handleBulkDelete = () => {
    const count = selectedIds.length;
    if (count === 0) return;
    if (window.confirm(`Are you sure you want to delete the ${count} selected students?`)) {
      bulkDelete(selectedIds);
      setSelectedIds([]);
    }
  };

  // Sorting Indicators helper
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <span className="opacity-30">↕</span>;
    return sortConfig.direction === 'ascending' ? ' ▲' : ' ▼';
  };

  return (
    <div className="space-y-6">
      {/* Search, Suggestion Panel, and Filters Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        {/* Search Bar & Auto-suggestions */}
        <div className="relative xl:col-span-1">
          <div className="relative">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              onFocus={() => setShowSuggestions(searchQuery.trim().length > 0)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="Search by Name or Roll No..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 ring-theme"
            />
          </div>

          {/* Autocomplete suggestions dropdown */}
          {showSuggestions && searchSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl z-20 overflow-hidden animate-scale-up">
              {searchSuggestions.map((s) => (
                <button
                  key={s.id}
                  onMouseDown={() => {
                    setSearchQuery(s.name);
                    setShowSuggestions(false);
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex justify-between items-center text-xs font-semibold"
                >
                  <span className="text-slate-850 dark:text-slate-200 font-sans">{s.name}</span>
                  <span className="text-theme font-mono font-bold text-[10px]">{s.rollNo}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filters dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 xl:col-span-3">
          <select
            value={filters.dept}
            onChange={(e) => handleFilterChange('dept', e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold"
          >
            <option value="">All Departments</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics</option>
            <option value="Electrical">Electrical</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
          </select>

          <select
            value={filters.year}
            onChange={(e) => handleFilterChange('year', e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold"
          >
            <option value="">All Years</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>

          <select
            value={filters.section}
            onChange={(e) => handleFilterChange('section', e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold"
          >
            <option value="">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>

          <select
            value={filters.gender}
            onChange={(e) => handleFilterChange('gender', e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold"
          >
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={filters.result}
            onChange={(e) => handleFilterChange('result', e.target.value)}
            className="col-span-2 sm:col-span-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold"
          >
            <option value="">All Results</option>
            <option value="Pass">Passed</option>
            <option value="Fail">Failed</option>
          </select>
        </div>
      </div>

      {/* Bulk Delete Bar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between p-4 rounded-xl bg-rose-50 dark:bg-rose-950/10 border border-rose-200 dark:border-rose-900/50 animate-scale-up">
          <span className="text-xs font-bold text-rose-700 dark:text-rose-400">
            {selectedIds.length} students selected for bulk operations
          </span>
          <button
            onClick={handleBulkDelete}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-rose-600 hover:bg-rose-750 text-white text-xs font-bold rounded-lg shadow transition-colors"
          >
            <FiTrash2 className="w-3.5 h-3.5" />
            <span>Bulk Delete</span>
          </button>
        </div>
      )}

      {/* Responsive Table Container */}
      <div className="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
        <table className="w-full text-left border-collapse font-sans min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <th className="py-4 px-5 w-12 text-center">
                <input
                  type="checkbox"
                  checked={isAllOnPageSelected}
                  onChange={handleSelectAll}
                  className="rounded text-theme focus:ring-theme"
                />
              </th>
              <th className="py-4 px-4 cursor-pointer hover:text-slate-800 dark:hover:text-white select-none" onClick={() => requestSort('rollNo')}>
                Roll No {getSortIcon('rollNo')}
              </th>
              <th className="py-4 px-4 cursor-pointer hover:text-slate-800 dark:hover:text-white select-none" onClick={() => requestSort('name')}>
                Name {getSortIcon('name')}
              </th>
              <th className="py-4 px-4 cursor-pointer hover:text-slate-800 dark:hover:text-white select-none" onClick={() => requestSort('dept')}>
                Department {getSortIcon('dept')}
              </th>
              <th className="py-4 px-4 text-center">Year & Sec</th>
              <th className="py-4 px-4 cursor-pointer text-center hover:text-slate-800 dark:hover:text-white select-none" onClick={() => requestSort('marks')}>
                Marks {getSortIcon('marks')}
              </th>
              <th className="py-4 px-4 text-center">Grade</th>
              <th className="py-4 px-4 text-center">Status</th>
              <th className="py-4 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm">
            {paginatedStudents.length === 0 ? (
              <tr>
                <td colSpan="9" className="py-12 text-center text-slate-450 dark:text-slate-550 font-medium">
                  <FiInfo className="w-8 h-8 mx-auto text-slate-350 dark:text-slate-650 mb-2" />
                  No students found matching filters.
                </td>
              </tr>
            ) : (
              paginatedStudents.map((student) => {
                const isFav = favorites.includes(student.id);
                const grade = calculateGrade(student.marks);
                const status = calculatePassStatus(student.marks);
                const topper = isTopper(student, rankedStudents);

                return (
                  <tr 
                    key={student.id} 
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                  >
                    {/* Checkbox */}
                    <td className="py-4 px-5 text-center">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(student.id)}
                        onChange={() => handleSelectOne(student.id)}
                        className="rounded text-theme focus:ring-theme"
                      />
                    </td>

                    {/* Roll number */}
                    <td className="py-4 px-4 font-mono font-bold text-slate-800 dark:text-slate-200">
                      {student.rollNo}
                    </td>

                    {/* Profile & Name */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 shrink-0">
                          {student.photo ? (
                            <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center font-bold text-xs bg-theme/10 text-theme">
                              {student.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-850 dark:text-slate-100 flex items-center gap-1.5">
                            {student.name}
                            {topper && (
                              <span 
                                title="Academic Topper 👑"
                                className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-500"
                              >
                                <FiAward className="w-3.5 h-3.5 fill-amber-500/20" />
                              </span>
                            )}
                          </span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500">{student.email}</span>
                        </div>
                      </div>
                    </td>

                    {/* Department */}
                    <td className="py-4 px-4 text-slate-700 dark:text-slate-300 font-medium">
                      {student.dept}
                    </td>

                    {/* Year/Sec */}
                    <td className="py-4 px-4 text-center text-xs font-bold text-slate-550 dark:text-slate-400">
                      {student.year.replace(' Year', '')} - {student.section}
                    </td>

                    {/* Marks */}
                    <td className="py-4 px-4 text-center font-bold text-slate-850 dark:text-slate-100 font-mono">
                      {student.marks}
                    </td>

                    {/* Grade */}
                    <td className="py-4 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-xs font-extrabold ${
                        grade.startsWith('A') 
                          ? 'bg-emerald-100/80 dark:bg-emerald-950/20 text-emerald-600'
                          : grade === 'B' || grade === 'C'
                          ? 'bg-blue-100/80 dark:bg-blue-950/20 text-blue-600'
                          : grade === 'D'
                          ? 'bg-amber-100/80 dark:bg-amber-950/20 text-amber-600'
                          : 'bg-rose-100/80 dark:bg-rose-950/20 text-rose-600'
                      }`}>
                        {grade}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        status === 'Pass' 
                          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                          : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                      }`}>
                        {status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => toggleFavorite(student.id)}
                          title={isFav ? "Remove from Favorites" : "Add to Favorites"}
                          className={`p-1.5 rounded-lg border transition-colors ${
                            isFav 
                              ? 'border-amber-250 bg-amber-50 dark:bg-amber-950/15 text-amber-500 hover:bg-amber-100' 
                              : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <FiStar className={`w-3.5 h-3.5 ${isFav ? 'fill-amber-500' : ''}`} />
                        </button>
                        <button
                          onClick={() => onView(student)}
                          title="View Profile"
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-theme hover:bg-theme/5 hover:border-theme/20 transition-colors"
                        >
                          <FiEye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onShowID(student)}
                          title="Generate ID Card"
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-theme hover:bg-theme/5 hover:border-theme/20 transition-colors"
                        >
                          <span className="text-[10px] font-extrabold uppercase px-0.5">ID</span>
                        </button>
                        <button
                          onClick={() => onEdit(student)}
                          title="Edit Details"
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-theme hover:bg-theme/5 hover:border-theme/20 transition-colors"
                        >
                          <FiEdit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(student.id, student.name)}
                          title="Delete Student"
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 hover:border-rose-250 transition-colors"
                        >
                          <FiTrash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls & Page Size */}
      {totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
          {/* Page size indicator */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Show</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
            <span>entries (Total: {totalItems})</span>
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                    currentPage === p
                      ? 'bg-theme text-white shadow'
                      : 'border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-655 dark:text-slate-400'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
