// Fixed admin credentials - DO NOT CHANGE
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'BioinfoCamp2024!'
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return localStorage.getItem('adminAuthenticated') === 'true';
};

// Authenticate admin user
export const authenticateAdmin = (username: string, password: string): boolean => {
  const isValid = 
    username === ADMIN_CREDENTIALS.username && 
    password === ADMIN_CREDENTIALS.password;
  
  if (isValid) {
    localStorage.setItem('adminAuthenticated', 'true');
    localStorage.setItem('adminLoginTime', new Date().toISOString());
  }
  
  return isValid;
};

// Logout admin user
export const logoutAdmin = (): void => {
  localStorage.removeItem('adminAuthenticated');
  localStorage.removeItem('adminLoginTime');
};

// Get admin session info
export const getAdminSession = () => {
  const isAuth = isAuthenticated();
  const loginTime = localStorage.getItem('adminLoginTime');
  
  return {
    isAuthenticated: isAuth,
    loginTime: loginTime ? new Date(loginTime) : null,
    username: isAuth ? ADMIN_CREDENTIALS.username : null
  };
};

// Check if session is still valid (optional: add session timeout)
export const isSessionValid = (): boolean => {
  if (!isAuthenticated()) return false;
  
  const loginTime = localStorage.getItem('adminLoginTime');
  if (!loginTime) return false;
  
  const loginDate = new Date(loginTime);
  const now = new Date();
  const hoursSinceLogin = (now.getTime() - loginDate.getTime()) / (1000 * 60 * 60);
  
  // Session expires after 24 hours
  return hoursSinceLogin < 24;
};




