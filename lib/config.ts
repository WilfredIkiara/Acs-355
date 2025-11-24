// config.ts
const getApiBaseUrl = () => {
  // For development - adjust based on your environment
  if (__DEV__) {
    // Use your computer's IP address when running on physical devices
    // return 'http://192.168.1.XXX:3000';
    
    // For web browser development, you might need to use the same origin
    if (typeof window !== 'undefined') {
      return ''; // Relative URL for same origin
    }
    
    return 'http://localhost:3000';
  }
  
  // For production
  return 'https://your-production-api.com';
};

export const API_BASE_URL = getApiBaseUrl();