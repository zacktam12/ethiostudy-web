import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002/api/v1";

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

/* ------------------------------
   Request Interceptor
------------------------------- */
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window === "undefined") return config;

    const token =
      localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");

    // Ensure headers exist
    config.headers = config.headers ?? {};

    // Correct way to assign Authorization
    if (token) {
      (config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ------------------------------
   Response Interceptor
------------------------------- */
api.interceptors.response.use(
  (response) => response,
  async (
    error: AxiosError & { config: InternalAxiosRequestConfig & { _retry?: boolean } }
  ) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;

      if (typeof window === "undefined") return Promise.reject(error);

      const refreshToken =
        localStorage.getItem("refreshToken") || sessionStorage.getItem("refreshToken");

      if (refreshToken) {
        try {
          const response = await axios.post(
            `${BASE_URL}/auth/refresh`,
            {},
            { headers: { Authorization: `Bearer ${refreshToken}` } }
          );

          const accessToken = response.data.access_token || response.data.tokens?.accessToken || response.data.accessToken;
          const newRefreshToken = response.data.refresh_token || response.data.tokens?.refreshToken || response.data.refreshToken;

          if (accessToken && newRefreshToken) {
            const storage = localStorage.getItem("refreshToken") ? localStorage : sessionStorage;
            storage.setItem("accessToken", accessToken);
            storage.setItem("refreshToken", newRefreshToken);

            // Ensure headers exist before assigning
            originalRequest.headers = originalRequest.headers ?? {};
            (originalRequest.headers as Record<string, string>).Authorization = `Bearer ${accessToken}`;

            return api(originalRequest);
          } else {
             console.error("Token refresh failed: response format unexpected", response.data);
             logoutUser();
          }
        } catch (refreshError) {
          console.error("Token refresh failed:", refreshError);
          logoutUser();
        }
      } else {
        logoutUser();
      }
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      logoutUser();
    }

    return Promise.reject(error);
  }
);

/* ------------------------------
   Helper: Logout user
------------------------------- */
function logoutUser() {
  if (typeof window !== "undefined") {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/auth/login";
  }
}
