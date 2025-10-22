// Test file for CSV export functionality
import { convertEnrollmentsToCSV, convertStatsToCSV, createComprehensiveCSV } from './csvExport';

// Sample test data
const sampleEnrollments = [
  {
    id: 1,
    email: 'john.doe@example.com',
    name: 'John Doe',
    course_title: 'Master R for bioinformatics',
    enrolled_at: '2024-01-15T10:30:00.000Z'
  },
  {
    id: 2,
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    course_title: 'RNA-Seq Data Analysis',
    enrolled_at: '2024-01-16T14:45:00.000Z'
  }
];

const sampleStats = {
  totalEnrollments: 2,
  uniqueUsers: 2,
  enrollmentsByCourse: [
    { course_title: 'Master R for bioinformatics', enrollments: 1 },
    { course_title: 'RNA-Seq Data Analysis', enrollments: 1 }
  ]
};

// Test functions
export const testCSVGeneration = () => {
  console.log('Testing CSV generation...');
  
  // Test enrollments CSV
  const enrollmentsCSV = convertEnrollmentsToCSV(sampleEnrollments);
  console.log('Enrollments CSV:', enrollmentsCSV);
  
  // Test stats CSV
  const statsCSV = convertStatsToCSV(sampleStats);
  console.log('Stats CSV:', statsCSV);
  
  // Test comprehensive CSV
  const comprehensiveCSV = createComprehensiveCSV(sampleEnrollments, sampleStats);
  console.log('Comprehensive CSV:', comprehensiveCSV);
  
  console.log('CSV generation test completed successfully!');
};

// Run test if this file is imported
if (typeof window !== 'undefined') {
  // Only run in browser environment
  console.log('CSV Export utilities loaded successfully');
}




