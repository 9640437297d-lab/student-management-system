/**
 * CSV Import and Export Utilities
 */

// Export students to CSV
export const exportStudentsToCSV = (students) => {
  if (!students || students.length === 0) return;

  const headers = [
    'Roll Number',
    'Name',
    'Department',
    'Year',
    'Section',
    'Email',
    'Phone Number',
    'Gender',
    'Date of Birth',
    'Address',
    'Marks'
  ];

  const rows = students.map((s) => [
    `"${(s.rollNo || '').replace(/"/g, '""')}"`,
    `"${(s.name || '').replace(/"/g, '""')}"`,
    `"${(s.dept || '').replace(/"/g, '""')}"`,
    `"${(s.year || '').replace(/"/g, '""')}"`,
    `"${(s.section || '').replace(/"/g, '""')}"`,
    `"${(s.email || '').replace(/"/g, '""')}"`,
    `"${(s.phone || '').replace(/"/g, '""')}"`,
    `"${(s.gender || '').replace(/"/g, '""')}"`,
    `"${(s.dob || '').replace(/"/g, '""')}"`,
    `"${(s.address || '').replace(/"/g, '""')}"`,
    s.marks
  ]);

  const csvContent =
    'data:text/csv;charset=utf-8,' +
    [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `students_export_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Import students from CSV text
export const parseCSV = (text) => {
  const lines = text.split(/\r?\n/);
  if (lines.length <= 1) return [];

  // Parse header
  const headers = lines[0].split(',').map((h) => h.trim().replace(/^["']|["']$/g, ''));
  
  // Field mappings mapping CSV headers to Student properties
  const headerMap = {
    'roll number': 'rollNo',
    'rollno': 'rollNo',
    'roll': 'rollNo',
    'name': 'name',
    'department': 'dept',
    'dept': 'dept',
    'year': 'year',
    'section': 'section',
    'email': 'email',
    'phone number': 'phone',
    'phone': 'phone',
    'gender': 'gender',
    'date of birth': 'dob',
    'dob': 'dob',
    'address': 'address',
    'marks': 'marks',
  };

  const parsedStudents = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Simple CSV parser supporting quotes
    const values = [];
    let insideQuote = false;
    let currentValue = '';

    for (let charIdx = 0; charIdx < line.length; charIdx++) {
      const char = line[charIdx];
      if (char === '"') {
        insideQuote = !insideQuote;
      } else if (char === ',' && !insideQuote) {
        values.push(currentValue.trim().replace(/^["']|["']$/g, ''));
        currentValue = '';
      } else {
        currentValue += char;
      }
    }
    values.push(currentValue.trim().replace(/^["']|["']$/g, ''));

    if (values.length < headers.length) continue;

    const studentObj = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
      photo: null, // default empty photo
    };

    headers.forEach((header, index) => {
      const key = headerMap[header.toLowerCase()];
      if (key) {
        let val = values[index];
        if (key === 'marks') {
          val = Number(val);
          if (isNaN(val)) val = 0;
        }
        studentObj[key] = val;
      }
    });

    // Make sure we have a few critical fields before adding
    if (studentObj.rollNo && studentObj.name) {
      parsedStudents.push(studentObj);
    }
  }

  return parsedStudents;
};
