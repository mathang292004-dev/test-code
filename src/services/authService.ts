import { API_ENDPOINTS } from '@/constants/api';

import { parseAxiosError } from './apiHelper';
import axiosInstance from './axios';

import type { LoginCredentials, LoginResponse, RegisterData, User } from '@/interfaces';

/**
 * Login — OAuth2 form-urlencoded
 */
export const login = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  try {
    const response = await axiosInstance.post<LoginResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      new URLSearchParams({
        grant_type: '',
        username: credentials.username,
        password: credentials.password,
        scope: '',
        client_id: '',
        client_secret: '',
      }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );
    return response.data;
  } catch (error) {
    throw parseAxiosError(error);
  }
};

/**
 * Register — JSON payload
 */
export const register = async (payload: RegisterData): Promise<LoginResponse> => {
  try {
    const response = await axiosInstance.post<LoginResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      payload
    );
    return response.data;
  } catch (error) {
    throw parseAxiosError(error);
  }
};

/**
 * Forgot password — sends reset link to email
 */
export const forgotPassword = async (email: string): Promise<void> => {
  try {
    await axiosInstance.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
  } catch (error) {
    throw parseAxiosError(error);
  }
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = async (): Promise<User> => {
  try {
    const response = await axiosInstance.get<User>(API_ENDPOINTS.AUTH.ME);
    return response.data;
  } catch (error) {
    throw parseAxiosError(error);
  }
};
