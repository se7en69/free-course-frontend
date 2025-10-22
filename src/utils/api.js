// Environment-based API configuration
const getApiBaseUrl = () => {
  // Check for environment variable first
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  
  // Check if we're in production (Netlify deployment)
  if (window.location.hostname === 'learnbioinformatics.online' || 
      window.location.hostname.includes('netlify.app')) {
    return '/api'; // Use relative paths for Netlify Functions
  }
  
  // Development fallback
  return 'http://localhost:5000/api';
};

const API_BASE_URL = getApiBaseUrl();

// Check if user is enrolled in a course
export const checkEnrollment = async (courseTitle, email) => {
  try {
    const response = await fetch(`${API_BASE_URL}/enrollments/check/${encodeURIComponent(courseTitle)}/${encodeURIComponent(email)}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error checking enrollment:', error);
    return { enrolled: false, error: error.message };
  }
};

// Enroll user in a course
export const enrollUser = async (email, name, courseTitle) => {
  try {
    const response = await fetch(`${API_BASE_URL}/enrollments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim(),
        name: name.trim(),
        courseTitle: courseTitle.trim()
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Enrollment failed');
    }
    
    return data;
  } catch (error) {
    console.error('Error enrolling user:', error);
    throw error;
  }
};

// Get all enrollments (for admin purposes)
export const getAllEnrollments = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/enrollments`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching enrollments:', error);
    return [];
  }
};

// Get enrollment statistics
export const getEnrollmentStats = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/enrollments/stats`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching stats:', error);
    return null;
  }
};

// Check if backend is running
export const checkBackendHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    const data = await response.json();
    return data.status === 'OK';
  } catch (error) {
    console.error('Backend not available:', error);
    return false;
  }
};

// Get contact form submissions
export const getContactSubmissions = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/contact/submissions`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching contact submissions:', error);
    return [];
  }
};
