/**
 * Validation Helper Utilities
 */

// Name should contain only letters and spaces
export const validateName = (name) => {
  if (!name || name.trim() === '') {
    return 'Name is required';
  }
  const nameRegex = /^[A-Za-z\s]+$/;
  if (!nameRegex.test(name.trim())) {
    return 'Name should contain only letters';
  }
  return null;
};

// Roll Number validation
export const validateRollNumber = (rollNo, existingStudents, currentStudentId = null) => {
  if (!rollNo || rollNo.trim() === '') {
    return 'Roll number is required';
  }
  const cleanedRoll = rollNo.trim().toUpperCase();
  const isDuplicate = existingStudents.some(
    (student) => student.rollNo.toUpperCase() === cleanedRoll && student.id !== currentStudentId
  );
  if (isDuplicate) {
    return 'Roll number must be unique. This roll number already exists.';
  }
  return null;
};

// Email validation
export const validateEmail = (email) => {
  if (!email || email.trim() === '') {
    return 'Email is required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return 'Email address is invalid';
  }
  return null;
};

// Phone validation (exactly 10 digits)
export const validatePhone = (phone) => {
  if (!phone || phone.trim() === '') {
    return 'Phone number is required';
  }
  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(phone.trim())) {
    return 'Phone number must contain exactly 10 digits';
  }
  return null;
};

// Marks validation (number between 0 and 100)
export const validateMarks = (marks) => {
  if (marks === undefined || marks === null || marks === '') {
    return 'Marks are required';
  }
  const marksNum = Number(marks);
  if (isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
    return 'Marks should be a number between 0 and 100';
  }
  return null;
};

// General required check
export const validateRequired = (value, fieldName) => {
  if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  return null;
};

// Validate the full student object
export const validateStudent = (student, existingStudents, isEditMode = false) => {
  const errors = {};

  const rollError = validateRollNumber(student.rollNo, existingStudents, isEditMode ? student.id : null);
  if (rollError) errors.rollNo = rollError;

  const nameError = validateName(student.name);
  if (nameError) errors.name = nameError;

  const emailError = validateEmail(student.email);
  if (emailError) errors.email = emailError;

  const phoneError = validatePhone(student.phone);
  if (phoneError) errors.phone = phoneError;

  const marksError = validateMarks(student.marks);
  if (marksError) errors.marks = marksError;

  // Validate other required fields
  const requiredFields = {
    dept: 'Department',
    year: 'Year',
    section: 'Section',
    gender: 'Gender',
    dob: 'Date of Birth',
    address: 'Address',
  };

  Object.entries(requiredFields).forEach(([field, label]) => {
    const error = validateRequired(student[field], label);
    if (error) errors[field] = error;
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
