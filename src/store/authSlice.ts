import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@/constants';

import type { ApiError, AuthState, LoadingState, User } from '@/interfaces';

const initialState: AuthState = {
  data: null,
  token: null,
  isAuthenticated: false,
  loading: 'idle',
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.data = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.loading = 'succeeded';
      state.error = null;
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.data = action.payload;
      state.isAuthenticated = true;
      state.loading = 'succeeded';
    },
    setLoading: (state, action: PayloadAction<LoadingState>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<ApiError | null>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },
    clearAuth: (state) => {
      state.data = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = 'idle';
      state.error = null;

      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    },
    hydrateAuth: (state) => {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
        const userStr = localStorage.getItem(STORAGE_KEYS.USER);

        if (token && userStr) {
          try {
            const parsed = JSON.parse(userStr);
            if (
              parsed &&
              typeof parsed === 'object' &&
              'id' in parsed &&
              'email' in parsed
            ) {
              state.data = parsed as User;
              state.token = token;
              state.isAuthenticated = true;
            } else {
              localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
              localStorage.removeItem(STORAGE_KEYS.USER);
            }
          } catch {
            localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
            localStorage.removeItem(STORAGE_KEYS.USER);
          }
        }
      }
    },
  },
});

export const { setAuth, setUser, setLoading, setError, clearAuth, hydrateAuth } =
  authSlice.actions;
export default authSlice.reducer;
