import { STORAGE_KEYS } from '@/constants';

import type { ApiError } from '@/interfaces';
import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';

/**
 * Navigation helper — allows the interceptor to trigger route changes
 * via the Next.js App Router without using window.location.
 * The Providers component injects the actual router.push function at mount.
 */
let navigateTo: ((path: string) => void) | null = null;

export const setNavigate = (fn: ((path: string) => void) | null) => {
  navigateTo = fn;
};

/**
 * Get auth token from localStorage
 */
const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  }
  return null;
};

/**
 * Setup Request Interceptor — attaches Bearer token to every request
 */
const setupRequestInterceptor = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = getAuthToken();
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error: AxiosError) => Promise.reject(error)
  );
};

/**
 * Setup Response Interceptor — normalizes errors into ApiError shape
 */
const setupResponseInterceptor = (instance: AxiosInstance) => {
  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiError>) => {
      // Server responded with an error status
      if (error.response) {
        const { status, data } = error.response;

        // 401 — clear auth & redirect to login via Next.js router
        if (status === 401 && typeof window !== 'undefined') {
          localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.USER);

          if (!window.location.pathname.includes('/login') && navigateTo) {
            navigateTo('/login');
          }
        }

        const normalizedError: ApiError = {
          message: data?.detail || data?.message || 'An error occurred',
          detail: data?.detail,
          code: data?.code,
          status,
          errors: data?.errors,
        };
        return Promise.reject(normalizedError);
      }

      // Network error (no response received)
      if (error.request) {
        return Promise.reject({
          message: 'Network error — please check your connection',
          status: 0,
        } satisfies ApiError);
      }

      // Request setup error
      return Promise.reject({
        message: error.message || 'Request configuration error',
      } satisfies ApiError);
    }
  );
};

/**
 * Setup all interceptors
 */
export const setupInterceptors = (instance: AxiosInstance) => {
  setupRequestInterceptor(instance);
  setupResponseInterceptor(instance);
};
