/**
 * Statistics and Academic Calculation Utilities
 */

// Calculate Grade based on marks
export const calculateGrade = (marks) => {
  const m = Number(marks);
  if (isNaN(m)) return 'F';
  if (m >= 90) return 'A+';
  if (m >= 80) return 'A';
  if (m >= 70) return 'B';
  if (m >= 60) return 'C';
  if (m >= 50) return 'D';
  return 'F';
};

// Calculate GPA based on marks/grade
export const calculateGPA = (marks) => {
  const m = Number(marks);
  if (isNaN(m)) return 0.0;
  if (m >= 90) return 4.0;
  if (m >= 80) return 3.5;
  if (m >= 70) return 3.0;
  if (m >= 60) return 2.5;
  if (m >= 50) return 2.0;
  return 0.0;
};

// Pass/Fail status (Pass if marks >= 50)
export const calculatePassStatus = (marks) => {
  return Number(marks) >= 50 ? 'Pass' : 'Fail';
};

// Calculate ranks for students based on marks
export const calculateRanks = (students) => {
  if (!students || students.length === 0) return [];

  // Sort students by marks descending
  const sorted = [...students].sort((a, b) => Number(b.marks) - Number(a.marks));

  let currentRank = 1;
  let prevMarks = null;
  let countAtRank = 0;

  return sorted.map((student, index) => {
    const studentMarks = Number(student.marks);
    if (prevMarks !== null && studentMarks < prevMarks) {
      currentRank += countAtRank;
      countAtRank = 1;
    } else {
      countAtRank++;
    }
    prevMarks = studentMarks;
    return {
      ...student,
      rank: currentRank,
    };
  });
};

// Get general dashboard statistics
export const getStats = (students) => {
  const total = students.length;
  if (total === 0) {
    return {
      total: 0,
      passed: 0,
      failed: 0,
      passPercentage: 0,
      averageMarks: 0,
      highestMarks: 0,
      lowestMarks: 0,
    };
  }

  let totalMarks = 0;
  let passed = 0;
  let highest = -Infinity;
  let lowest = Infinity;

  students.forEach((student) => {
    const m = Number(student.marks);
    totalMarks += m;
    if (m >= 50) passed++;
    if (m > highest) highest = m;
    if (m < lowest) lowest = m;
  });

  const failed = total - passed;
  const average = totalMarks / total;

  return {
    total,
    passed,
    failed,
    passPercentage: Number(((passed / total) * 100).toFixed(1)),
    averageMarks: Number(average.toFixed(1)),
    highestMarks: highest === -Infinity ? 0 : highest,
    lowestMarks: lowest === Infinity ? 0 : lowest,
  };
};

// Check if student is a topper (e.g. rank 1 or marks >= 95)
export const isTopper = (student, rankedStudents) => {
  if (!rankedStudents || rankedStudents.length === 0) return false;
  const match = rankedStudents.find((s) => s.id === student.id);
  // Topper is rank 1 or mark >= 95
  return match && (match.rank === 1 || Number(match.marks) >= 95);
};
