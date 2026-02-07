import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { AxiosError } from "axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAvatarUrl(url?: string | null) {
  if (!url) return "";
  if (url.startsWith("http") || url.startsWith("https")) return url;
  
  // Assuming backend is at process.env.NEXT_PUBLIC_API_URL or default
  // We need the BASE URL (e.g. localhost:3000), not necessarily /api/v1
  // If NEXT_PUBLIC_API_URL includes /api/v1, we might need to strip it or us a separate env var.
  // For now, let's assume relative paths need to be prepended with the backend origin.
  
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  // Remove /api/v1 if present to get base host for static files
  const baseUrl = apiUrl.replace('/api/v1', '');
  
  // Ensure url starts with /
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  
  return `${baseUrl}${cleanPath}`;
}

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    if (error.response) {
      // Prioritize backend message if available
      const backendMessage = error.response.data?.message;
      if (backendMessage) return backendMessage;

      // Fallback based on status code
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
