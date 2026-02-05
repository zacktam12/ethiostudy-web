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

// Response interceptor for global error handling (optional but recommended)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // We can handle global 401s here if needed, or let React Query handle it via queries
    return Promise.reject(error);
  }
);
