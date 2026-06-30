import React, { useState } from 'react';
import { useStudentContext } from '../context/StudentContext';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi';

export default function ContactPage() {
  const { showToast, setLoading } = useStudentContext();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const formErrors = {};
    if (!formData.name.trim()) formErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      formErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      formErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) formErrors.subject = 'Subject is required';
    if (!formData.message.trim()) formErrors.message = 'Message is required';
    
    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      // Simulate API submit latency
      setTimeout(() => {
        setLoading(false);
        showToast('Thank you for reaching out! Your message was submitted successfully.', 'success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 700);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in font-sans text-slate-800 dark:text-slate-200">
      {/* Title */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-xl font-extrabold text-slate-850 dark:text-white tracking-tight">
          Admin Support & Contact
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Submit queries, report system issues, or request administrative support.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact Form card */}
        <div className="lg:col-span-2 p-5 sm:p-6 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white mb-4">
            Send Feedback / Query
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rohan Verma"
                  className={`form-input text-xs ${errors.name ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                />
                {errors.name && <p className="text-xs font-semibold text-rose-500 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. rohan@example.com"
                  className={`form-input text-xs ${errors.email ? 'border-rose-500 focus:ring-rose-500' : ''}`}
                />
                {errors.email && <p className="text-xs font-semibold text-rose-500 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. System Access Issue"
                className={`form-input text-xs ${errors.subject ? 'border-rose-500 focus:ring-rose-500' : ''}`}
              />
              {errors.subject && <p className="text-xs font-semibold text-rose-500 mt-1">{errors.subject}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase">
                Message Content
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Write your detailed query or feedback here..."
                className={`form-input text-xs resize-none ${errors.message ? 'border-rose-500 focus:ring-rose-500' : ''}`}
              ></textarea>
              {errors.message && <p className="text-xs font-semibold text-rose-500 mt-1">{errors.message}</p>}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 bg-theme text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg hover:bg-theme-hover transition-all duration-200"
              >
                <FiSend className="w-3.5 h-3.5" />
                <span>Submit Query</span>
              </button>
            </div>
          </form>
        </div>

        {/* Admin contact sidebar info */}
        <div className="space-y-4">
          <div className="p-5 border border-slate-150 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm">
            <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider mb-4">
              Academia Helpdesk
            </h3>
            <div className="space-y-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <div className="flex items-start gap-3">
                <FiMail className="w-5 h-5 text-theme shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold text-slate-450 uppercase block">EMAIL REGISTRAR</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5 block font-mono">support@academia.edu</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiPhone className="w-5 h-5 text-theme shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold text-slate-450 uppercase block">PHONE CONTACT</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5 block font-mono">+91 98765 43210</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-theme shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold text-slate-450 uppercase block">CAMPUS LOCATION</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5 block leading-normal">
                    Academia Campus Road,<br />Whitefield, Bangalore, Karnataka - 560066
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiClock className="w-5 h-5 text-theme shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold text-slate-450 uppercase block">OFFICE HOURS</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5 block">
                    Monday to Friday: 9:00 AM - 5:00 PM<br />Saturday: 9:00 AM - 1:00 PM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
