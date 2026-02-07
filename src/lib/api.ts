import axios from 'axios';

// Defaults to standard Next.js API route path
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // Crucial for HTTP-only cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach token if available
api.interceptors.request.use(
  (config) => {
    // Check both storages
    const token = typeof window !== 'undefined' 
      ? (localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken'))
      : null;
      
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for global error handling and token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Prevent infinite loops if refresh endpoint itself fails
    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url?.includes('/auth/refresh')) {
      originalRequest._retry = true;

      const refreshToken = typeof window !== 'undefined' 
        ? (localStorage.getItem('refreshToken') || sessionStorage.getItem('refreshToken')) 
        : null;

      if (refreshToken) {
        try {
          // Call refresh endpoint with Refresh Token in Authorization header (as required by RefreshTokenGuard)
          // We use a clean axios instance or explicit fetch to avoid interceptors interfering
          const response = await axios.post(
             `${BASE_URL}/auth/refresh`, 
             {}, 
             {
               headers: {
                 Authorization: `Bearer ${refreshToken}`
               }
             }
          );

          if (response.data && response.data.tokens) {
            const { accessToken: newAccessToken, refreshToken: newRefreshToken } = response.data.tokens;

            // Update storage
            const isLocal = !!localStorage.getItem('refreshToken');
            const storage = isLocal ? localStorage : sessionStorage;
            
            storage.setItem('accessToken', newAccessToken);
            storage.setItem('refreshToken', newRefreshToken);

            // Update header for original request and retry
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return api(originalRequest);
          }
        } catch (refreshError) {
          console.error("Token refresh failed:", refreshError);
          // Clear auth state and redirect to login if refresh fails
           if (typeof window !== 'undefined') {
              localStorage.removeItem('accessToken');
              localStorage.removeItem('refreshToken');
              localStorage.removeItem('user');
              sessionStorage.removeItem('accessToken');
              sessionStorage.removeItem('refreshToken');
              sessionStorage.removeItem('user');
              
              // Optional: Redirect to login
              window.location.href = '/auth/login';
           }
        }
      }
    }

    // If we are here, it means we got an error that wasn't a 401 we could refresh,
    // OR we tried to refresh and failed (handled above),
    // OR we had no refresh token to begin with.

    // Global 401 "Catch-all": If status is 401 and we are not retrying (meaning we gave up or never started),
    // force a logout/redirect. This handles cases where local storage was cleared or refresh token is missing.
    if (error.response?.status === 401 && !originalRequest._retry) {
       if (typeof window !== 'undefined') {
          // Clean up any stale data just in case
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('user');
          sessionStorage.removeItem('accessToken');
          sessionStorage.removeItem('refreshToken');
          sessionStorage.removeItem('user');
          
          window.location.href = '/auth/login';
       }
    }

    return Promise.reject(error);
  }
);
