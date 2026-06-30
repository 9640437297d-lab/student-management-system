import React, { useState, useEffect } from 'react';
import { useStudentContext } from '../../context/StudentContext';
import { 
  validateName, 
  validateRollNumber, 
  validateEmail, 
  validatePhone, 
  validateMarks, 
  validateRequired 
} from '../../utils/validationHelper';
import { FiUser, FiMail, FiPhone, FiMapPin, FiAward, FiUpload, FiArrowRight, FiArrowLeft, FiCheck } from 'react-icons/fi';

const initialFormState = {
  rollNo: '',
  name: '',
  dept: '',
  year: '',
  section: '',
  email: '',
  phone: '',
  gender: '',
  dob: '',
  address: '',
  marks: '',
  photo: null,
};

export default function StudentForm({ studentToEdit = null, onSubmitSuccess }) {
  const { students, addStudent, updateStudent } = useStudentContext();
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1); // Steps: 1 (Personal), 2 (Contact), 3 (Academic)
  const [photoPreview, setPhotoPreview] = useState(null);

  // Sync edit data
  useEffect(() => {
    if (studentToEdit) {
      setFormData(studentToEdit);
      setPhotoPreview(studentToEdit.photo);
    } else {
      setFormData(initialFormState);
      setPhotoPreview(null);
    }
    setStep(1);
    setErrors({});
  }, [studentToEdit]);

  // Form Field Change Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'marks' ? (value === '' ? '' : Number(value)) : value,
    }));
    
    // Clear error inline
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Image Upload Handler
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1.5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, photo: 'Image size should be less than 1.5MB' }));
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, photo: reader.result }));
        setPhotoPreview(reader.result);
        setErrors((prev) => ({ ...prev, photo: null }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Validate fields for the active step
  const validateStep = (currentStep) => {
    const stepErrors = {};

    if (currentStep === 1) {
      const nameErr = validateName(formData.name);
      if (nameErr) stepErrors.name = nameErr;

      const genErr = validateRequired(formData.gender, 'Gender');
      if (genErr) stepErrors.gender = genErr;

      const dobErr = validateRequired(formData.dob, 'Date of Birth');
      if (dobErr) stepErrors.dob = dobErr;
    } 
    else if (currentStep === 2) {
      const emailErr = validateEmail(formData.email);
      if (emailErr) stepErrors.email = emailErr;

      const phoneErr = validatePhone(formData.phone);
      if (phoneErr) stepErrors.phone = phoneErr;

      const addrErr = validateRequired(formData.address, 'Address');
      if (addrErr) stepErrors.address = addrErr;
    } 
    else if (currentStep === 3) {
      const rollErr = validateRollNumber(formData.rollNo, students, studentToEdit?.id);
      if (rollErr) stepErrors.rollNo = rollErr;

      const deptErr = validateRequired(formData.dept, 'Department');
      if (deptErr) stepErrors.dept = deptErr;

      const yearErr = validateRequired(formData.year, 'Academic Year');
      if (yearErr) stepErrors.year = yearErr;

      const secErr = validateRequired(formData.section, 'Section');
      if (secErr) stepErrors.section = secErr;

      const marksErr = validateMarks(formData.marks);
      if (marksErr) stepErrors.marks = marksErr;
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  // Next step handler
  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  // Prev step handler
  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep(3)) {
      if (studentToEdit) {
        updateStudent(studentToEdit.id, formData);
      } else {
        addStudent(formData);
      }
      onSubmitSuccess();
    }
  };

  return (
    <div className="w-full">
      {/* Step Indicators */}
      <div className="flex items-center justify-between mb-8 max-w-md mx-auto relative">
        {/* Track Line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0" />
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-theme transition-all duration-300 -translate-y-1/2 z-0" 
          style={{ width: `${((step - 1) / 2) * 100}%` }}
        />

        {/* Steps */}
        {[1, 2, 3].map((s) => (
          <div key={s} className="relative z-10 flex flex-col items-center">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border ${
                step === s
                  ? 'bg-theme border-theme text-white shadow-lg shadow-theme/35 scale-110'
                  : step > s
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-500'
              }`}
            >
              {step > s ? <FiCheck className="w-5 h-5" /> : s}
            </div>
            <span
              className={`text-[11px] font-bold mt-1.5 transition-colors duration-200 ${
                step === s
                  ? 'text-theme'
                  : step > s
                  ? 'text-emerald-500'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              {s === 1 ? 'Personal' : s === 2 ? 'Contact' : 'Academic'}
            </span>
          </div>
        ))}
      </div>

      {/* Form Area */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* STEP 1: Personal Details */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <h4 className="text-sm font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Step 1: Personal Information
            </h4>
            
            {/* Student Name */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                Student Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Aditi Sharma"
                  className={`form-input pl-10 ${errors.name ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                />
              </div>
              {errors.name && (
                <p className="text-xs font-semibold text-rose-500 mt-1">{errors.name}</p>
              )}
            </div>

            {/* Gender and DOB in Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                  Gender <span className="text-rose-500">*</span>
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className={`form-input ${errors.gender ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && (
                  <p className="text-xs font-semibold text-rose-500 mt-1">{errors.gender}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                  Date of Birth <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className={`form-input ${errors.dob ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                />
                {errors.dob && (
                  <p className="text-xs font-semibold text-rose-500 mt-1">{errors.dob}</p>
                )}
              </div>
            </div>

            {/* Photo upload with preview */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                Profile Photo (Optional)
              </label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 overflow-hidden flex items-center justify-center shrink-0 shadow-inner">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <FiUser className="w-8 h-8 text-slate-350 dark:text-slate-650" />
                  )}
                </div>
                <div className="flex-1">
                  <label className="inline-flex items-center gap-2 px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-sm font-semibold text-slate-700 dark:text-slate-300 cursor-pointer transition-colors">
                    <FiUpload className="w-4 h-4 text-theme" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                  </label>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                    Accepts PNG/JPG. Max size 1.5MB.
                  </p>
                  {errors.photo && (
                    <p className="text-xs font-semibold text-rose-500 mt-1">{errors.photo}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Contact Details */}
        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <h4 className="text-sm font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Step 2: Contact & Address
            </h4>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. name@example.com"
                  className={`form-input pl-10 ${errors.email ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                />
              </div>
              {errors.email && (
                <p className="text-xs font-semibold text-rose-500 mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                Phone Number (10 Digits) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 9876543210"
                  className={`form-input pl-10 ${errors.phone ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                />
              </div>
              {errors.phone && (
                <p className="text-xs font-semibold text-rose-500 mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                Residential Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <FiMapPin className="absolute left-3 top-3 text-slate-400" />
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  placeholder="e.g. Street Name, Apartment, City, Postal Code"
                  className={`form-input pl-10 pt-2 resize-none ${
                    errors.address ? 'border-rose-500 focus:ring-rose-500' : ''
                  }`}
                ></textarea>
              </div>
              {errors.address && (
                <p className="text-xs font-semibold text-rose-500 mt-1">{errors.address}</p>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Academic Details */}
        {step === 3 && (
          <div className="space-y-5 animate-fade-in">
            <h4 className="text-sm font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Step 3: Academic Records
            </h4>

            {/* Roll Number & Marks in Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                  Roll Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="rollNo"
                  value={formData.rollNo}
                  onChange={handleChange}
                  placeholder="e.g. S101"
                  className={`form-input uppercase ${errors.rollNo ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                />
                {errors.rollNo && (
                  <p className="text-xs font-semibold text-rose-500 mt-1">{errors.rollNo}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                  Marks Obtained (0-100) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <FiAward className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="number"
                    name="marks"
                    min="0"
                    max="100"
                    value={formData.marks}
                    onChange={handleChange}
                    placeholder="e.g. 85"
                    className={`form-input pl-10 ${errors.marks ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                  />
                </div>
                {errors.marks && (
                  <p className="text-xs font-semibold text-rose-500 mt-1">{errors.marks}</p>
                )}
              </div>
            </div>

            {/* Department */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                Department <span className="text-rose-500">*</span>
              </label>
              <select
                name="dept"
                value={formData.dept}
                onChange={handleChange}
                className={`form-input ${errors.dept ? 'border-rose-500 focus:ring-rose-500' : ''}`}
              >
                <option value="">Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
                <option value="Electrical">Electrical</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
              </select>
              {errors.dept && (
                <p className="text-xs font-semibold text-rose-500 mt-1">{errors.dept}</p>
              )}
            </div>

            {/* Academic Year and Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                  Academic Year <span className="text-rose-500">*</span>
                </label>
                <select
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className={`form-input ${errors.year ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                >
                  <option value="">Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
                {errors.year && (
                  <p className="text-xs font-semibold text-rose-500 mt-1">{errors.year}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                  Section <span className="text-rose-500">*</span>
                </label>
                <select
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  className={`form-input ${errors.section ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                >
                  <option value="">Select Section</option>
                  <option value="A">Section A</option>
                  <option value="B">Section B</option>
                  <option value="C">Section C</option>
                </select>
                {errors.section && (
                  <p className="text-xs font-semibold text-rose-500 mt-1">{errors.section}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Buttons Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <div>
            {step > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                className="flex items-center gap-2 px-4 py-2 border border-slate-350 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold rounded-xl text-slate-700 dark:text-slate-300 transition-colors"
              >
                <FiArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}
          </div>

          <div>
            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 px-5 py-2.5 bg-theme text-white text-sm font-bold rounded-xl shadow-lg hover:bg-theme-hover transition-all duration-200"
              >
                <span>Continue</span>
                <FiArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 bg-theme text-white text-sm font-bold rounded-xl shadow-lg hover:bg-theme-hover transition-all duration-200"
              >
                <FiCheck className="w-4 h-4" />
                <span>{studentToEdit ? 'Save Updates' : 'Register Student'}</span>
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
