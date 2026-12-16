
import axios, {
  AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// Prevent refresh attempts after intentional logout.
let isLoggingOut = false;

// Reset this when a new login or registration starts.
export const setLoggingOut = (value: boolean) => {
  isLoggingOut = value;
};

interface RetryableConfig extends InternalAxiosRequestConfig {
  _retried?: boolean;
}

let refreshing: Promise<unknown> | null = null;

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryableConfig | undefined;

    if (!original) {
      return Promise.reject(error);
    }

    const isRefreshCall = original.url?.includes("/auth/refresh");

    const isAuthCall =
      original.url?.includes("/auth/login") ||
      original.url?.includes("/auth/register") ||
      original.url?.includes("/auth/forgot-password") ||
      original.url?.includes("/auth/reset-password") ||
      original.url?.includes("/auth/logout");

    // Do not refresh after intentional logout.
    if (isLoggingOut) {
      return Promise.reject(error);
    }

    if (
      error.response?.status === 401 &&
      !original._retried &&
      !isRefreshCall &&
      !isAuthCall
    ) {
      original._retried = true;

      try {
        if (!refreshing) {
          refreshing = api.post("/auth/refresh");
        }

        await refreshing;

        return api(original);
      } catch (refreshError) {
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }

        return Promise.reject(refreshError);
      } finally {
        refreshing = null;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
