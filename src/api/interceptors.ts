import type { InternalAxiosRequestConfig } from 'axios';
import axiosClient from './client';

axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    return config;
  },
  (error) => Promise.reject(error instanceof Error ? error : new Error('Failed to initiate network request!')),
);

axiosClient.interceptors.response.use();
