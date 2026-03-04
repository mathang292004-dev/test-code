import type { ApiError } from '@/interfaces';
import type { AxiosError } from 'axios';

/**
 * Parse Axios errors into a consistent ApiError shape.
 * Works with both interceptor-normalized errors and raw AxiosErrors.
 */
export const parseAxiosError = (error: unknown): ApiError => {
  // Already normalized by response interceptor
  if (
    error &&
    typeof error === 'object' &&
    'message' in error &&
    !('isAxiosError' in error)
  ) {
    return error as ApiError;
  }

  // Raw AxiosError (interceptor bypass or setup error)
  const axiosErr = error as AxiosError<ApiError>;
  if (axiosErr?.response?.data) {
    return {
      message: axiosErr.response.data.message || 'Something went wrong',
      status: axiosErr.response.status,
      code: axiosErr.response.data.code,
      errors: axiosErr.response.data.errors,
    };
  }

  // Network error (no response)
  if (axiosErr?.request) {
    return {
      message: 'Network error — please check your connection',
      status: 0,
    };
  }

  // Unknown error
  return { message: 'An unexpected error occurred' };
};
