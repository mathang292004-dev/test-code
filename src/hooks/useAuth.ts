import { STORAGE_KEYS } from '@/constants';

import { setAuth, setUser, setLoading, setError, clearAuth } from '@/store/authSlice';
import { useAppSelector, useAppDispatch } from '@/store/hooks';

import * as authService from '@/services/authService';

import type { ApiError, LoginCredentials, RegisterData, User } from '@/interfaces';

const toApiError = (error: unknown, fallback: string): ApiError => {
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return error as ApiError;
  }
  return { message: fallback };
};

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  const persistAuth = (accessToken: string, refreshToken: string, user: User) => {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, accessToken);
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  };

  const login = async (credentials: LoginCredentials) => {
    dispatch(setLoading('pending'));
    try {
      const response = await authService.login(credentials);
      persistAuth(response.access_token, response.refresh_token, response.user);
      dispatch(setAuth({ user: response.user, token: response.access_token }));
      return response;
    } catch (error) {
      dispatch(setError(toApiError(error, 'Login failed')));
      throw error;
    }
  };

  const register = async (data: RegisterData) => {
    dispatch(setLoading('pending'));
    try {
      const response = await authService.register(data);
      dispatch(setLoading('idle'));
      return response;
    } catch (error) {
      dispatch(setError(toApiError(error, 'Registration failed')));
      throw error;
    }
  };

  const fetchCurrentUser = async () => {
    dispatch(setLoading('pending'));
    try {
      const user = await authService.getCurrentUser();
      dispatch(setUser(user));
      return user;
    } catch (error) {
      dispatch(clearAuth());
      throw error;
    }
  };

  return {
    user: auth.data,
    token: auth.token,
    isAuthenticated: auth.isAuthenticated,
    isLoading: auth.loading === 'pending',
    login,
    register,
    fetchCurrentUser,
  };
};
