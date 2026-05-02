import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api/v1";

export const api = axios.create({
  baseURL: BASE_URL,

  withCredentials: true,
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window === "undefined") return config;

    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");

    config.headers = config.headers ?? {};

    if (token) {
      (config.headers as Record<string, string>).Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) => Promise.reject(error),
);

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,

  async (
    error: AxiosError & {
      config: InternalAxiosRequestConfig & { _retry?: boolean };
    },
  ) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest.headers) {
              (originalRequest.headers as Record<string, string>).Authorization = `Bearer ${token}`;
            }
            return api(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      if (typeof window === "undefined") {
        isRefreshing = false;
        return Promise.reject(error);
      }

      const refreshToken =
        localStorage.getItem("refreshToken") ||
        sessionStorage.getItem("refreshToken");

      if (refreshToken) {
        try {
          const response = await axios.post(
            `${BASE_URL}/auth/refresh`,
            {},
            { headers: { Authorization: `Bearer ${refreshToken}` } },
          );

          const accessToken =
            response.data.access_token ||
            response.data.tokens?.accessToken ||
            response.data.accessToken ||
            (response.data as any).data?.tokens?.accessToken ||
            (response.data as any).data?.accessToken;

          const newRefreshToken =
            response.data.refresh_token ||
            response.data.tokens?.refreshToken ||
            response.data.refreshToken ||
            (response.data as any).data?.tokens?.refreshToken ||
            (response.data as any).data?.refreshToken;

          if (accessToken) {
            const storage = localStorage.getItem("refreshToken")
              ? localStorage
              : sessionStorage;

            storage.setItem("accessToken", accessToken);
            if (newRefreshToken) {
              storage.setItem("refreshToken", newRefreshToken);
            }

            api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
            if (originalRequest.headers) {
              (originalRequest.headers as Record<string, string>).Authorization = `Bearer ${accessToken}`;
            }

            processQueue(null, accessToken);
            isRefreshing = false;

            return api(originalRequest);
          } else {
            processQueue(new Error("Token refresh failed: response format unexpected"), null);
            isRefreshing = false;
            logoutUser();
            return Promise.reject(error);
          }
        } catch (refreshError) {
          processQueue(refreshError, null);
          isRefreshing = false;
          logoutUser();
          return Promise.reject(refreshError);
        }
      } else {
        isRefreshing = false;
        logoutUser();
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);

function logoutUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");

    localStorage.removeItem("user");
    sessionStorage.removeItem("user");

    window.location.href = "/auth/login";
  }
}
