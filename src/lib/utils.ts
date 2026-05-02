import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { AxiosError } from "axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAvatarUrl(url?: any | null) {
  if (!url) return "";
  if (typeof url !== 'string') return "";
  if (url.includes("pravatar.cc")) return "";
  if (url.startsWith("http") || url.startsWith("https")) return url;
  
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';
  const baseUrl = apiUrl.replace('/api/v1', '');
  
  // Ensure url starts with /
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  
  return `${baseUrl}${cleanPath}?t=${new Date().getTime()}`;
}

export function getFileUrl(url?: any | null) {
  if (!url) return "/placeholder-course.jpg";
  if (typeof url !== 'string') return url; // Let FileUpload handle File objects
  if (url.startsWith("http") || url.startsWith("https")) return url;

  // If it's a local static image (not in uploads), return as is
  if (!url.startsWith("/uploads") && !url.startsWith("uploads")) {
      return url;
  }
  
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';
  const baseUrl = apiUrl.replace('/api/v1', '');
  
  // Ensure url starts with /
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  
  return `${baseUrl}${cleanPath}`;
}

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    if (error.response) {
      const backendMessage = error.response.data?.message;
      if (backendMessage) return backendMessage;

      switch (error.response.status) {
        case 400:
          return "Bad Request. Please check your input.";
        case 401:
          return "Session expired. Please log in again.";
        case 403:
          return "You do not have permission to perform this action.";
        case 404:
          return "Resource not found.";
        case 413:
          return "File size too large. Please upload a smaller image (max 5MB).";
        case 422:
          return "Validation error. Please check your form data.";
        case 500:
          return "Internal Server Error. Please try again later.";
        default:
          return `An error occurred (${error.response.status}).`;
      }
    }
    return error.message || "Network error. Please check your connection.";
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "An unknown error occurred.";
}

export function formatNumber(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (value >= 10000) {
    return `${(value / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return value.toLocaleString("en-US");
}

export function formatCurrency(value: number): string {
  return `ETB ${formatNumber(value)}`;
}
