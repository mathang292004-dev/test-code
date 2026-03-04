import axios from 'axios';

import { API_ENDPOINTS } from '@/constants/api';

import { parseAxiosError } from './apiHelper';
import axiosInstance from './axios';

import type { GetUpdatesParams, GetUpdatesResponse } from '@/interfaces';

/**
 * Get Updates — returns latest news, podcasts, or events
 */
export const getUpdates = async (
  params?: GetUpdatesParams,
  signal?: AbortSignal
): Promise<GetUpdatesResponse> => {
  try {
    const response = await axiosInstance.get<GetUpdatesResponse>(API_ENDPOINTS.UPDATES, {
      params,
      signal,
    });
    return response.data;
  } catch (error) {
    // Re-throw canceled requests so callers can ignore aborted fetches
    if (axios.isCancel(error)) throw error;
    throw parseAxiosError(error);
  }
};
