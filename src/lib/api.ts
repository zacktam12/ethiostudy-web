import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, 
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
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

            const isLocal = !!localStorage.getItem('refreshToken');
            const storage = isLocal ? localStorage : sessionStorage;
            
            storage.setItem('accessToken', newAccessToken);
            storage.setItem('refreshToken', newRefreshToken);

            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return api(originalRequest);
          }
        } catch (refreshError) {
          console.error("Token refresh failed:", refreshError);
           if (typeof window !== 'undefined') {
              localStorage.removeItem('accessToken');
              localStorage.removeItem('refreshToken');
              localStorage.removeItem('user');
              sessionStorage.removeItem('accessToken');
              sessionStorage.removeItem('refreshToken');
              sessionStorage.removeItem('user');
              
              window.location.href = '/auth/login';
           }
        }
      }
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
       if (typeof window !== 'undefined') {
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
