// CSV Export Utilities

interface EnrollmentData {
  id: number;
  email: string;
  name: string;
  course_title: string;
  enrolled_at: string;
}

interface StatsData {
  totalEnrollments: number;
  uniqueUsers: number;
  enrollmentsByCourse: Array<{
    course_title: string;
    enrollments: number;
  }>;
}

// Convert enrollment data to CSV format
export const convertEnrollmentsToCSV = (enrollments: EnrollmentData[]): string => {
  if (enrollments.length === 0) {
    return 'No enrollment data available';
  }

  // CSV headers
  const headers = [
    'ID',
    'Student Name',
    'Email Address',
    'Course Title',
    'Enrollment Date',
    'Enrollment Time'
  ];

  // Convert data to CSV rows
  const rows = enrollments.map(enrollment => {
    const enrollmentDate = new Date(enrollment.enrolled_at);
    const dateStr = enrollmentDate.toLocaleDateString('en-US');
    const timeStr = enrollmentDate.toLocaleTimeString('en-US');
    
    return [
      enrollment.id.toString(),
      `"${enrollment.name}"`, // Wrap in quotes to handle commas in names
      `"${enrollment.email}"`, // Wrap in quotes to handle special characters
      `"${enrollment.course_title}"`, // Wrap in quotes to handle commas in course titles
      dateStr,
      timeStr
    ];
  });

  // Combine headers and rows
  const csvContent = [headers, ...rows]
    .map(row => row.join(','))
    .join('\n');

  return csvContent;
};

// Convert stats data to CSV format
export const convertStatsToCSV = (stats: StatsData): string => {
  const headers = ['Metric', 'Value'];
  
  const rows = [
    ['Total Enrollments', stats.totalEnrollments.toString()],
    ['Unique Users', stats.uniqueUsers.toString()],
    ['Number of Courses', stats.enrollmentsByCourse.length.toString()],
    ['', ''], // Empty row for spacing
    ['Course Breakdown', ''],
    ['Course Title', 'Enrollments']
  ];

  // Add course breakdown
  stats.enrollmentsByCourse.forEach(course => {
    rows.push([`"${course.course_title}"`, course.enrollments.toString()]);
  });

  return [headers, ...rows]
    .map(row => row.join(','))
    .join('\n');
};

// Create comprehensive CSV with both enrollments and stats
export const createComprehensiveCSV = (
  enrollments: EnrollmentData[], 
  stats: StatsData
): string => {
  const enrollmentCSV = convertEnrollmentsToCSV(enrollments);
  const statsCSV = convertStatsToCSV(stats);
  
  return `${statsCSV}\n\n\nENROLLMENT DETAILS\n${enrollmentCSV}`;
};

// Download CSV file
export const downloadCSV = (csvContent: string, filename: string): void => {
  // Create blob with CSV content
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  
  // Create download link
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up
  URL.revokeObjectURL(url);
};

// Generate filename with current date
export const generateFilename = (type: 'enrollments' | 'stats' | 'comprehensive'): string => {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0]; // YYYY-MM-DD format
  const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '-'); // HH-MM-SS format
  
  const baseName = 'bioinformatics_course';
  
  switch (type) {
    case 'enrollments':
      return `${baseName}_enrollments_${dateStr}_${timeStr}.csv`;
    case 'stats':
      return `${baseName}_statistics_${dateStr}_${timeStr}.csv`;
    case 'comprehensive':
      return `${baseName}_complete_data_${dateStr}_${timeStr}.csv`;
    default:
      return `${baseName}_export_${dateStr}_${timeStr}.csv`;
  }
};

// Export enrollments only
export const exportEnrollments = (enrollments: EnrollmentData[]): void => {
  const csvContent = convertEnrollmentsToCSV(enrollments);
  const filename = generateFilename('enrollments');
  downloadCSV(csvContent, filename);
};

// Export statistics only
export const exportStats = (stats: StatsData): void => {
  const csvContent = convertStatsToCSV(stats);
  const filename = generateFilename('stats');
  downloadCSV(csvContent, filename);
};

// Export comprehensive data (both enrollments and stats)
export const exportComprehensive = (enrollments: EnrollmentData[], stats: StatsData): void => {
  const csvContent = createComprehensiveCSV(enrollments, stats);
  const filename = generateFilename('comprehensive');
  downloadCSV(csvContent, filename);
};




