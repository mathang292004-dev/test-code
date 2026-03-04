import axios from 'axios';

import { setupInterceptors } from './interceptors';

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL
    ? process.env.NEXT_PUBLIC_API_BASE_URL + '/api/v1'
    : '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
});

setupInterceptors(axiosInstance);

export default axiosInstance;
