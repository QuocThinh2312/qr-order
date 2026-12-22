import axios, { type AxiosInstance } from 'axios';
import { ENV } from '@/configs/env';
import type { ApiErrorResponse } from '@/types/api.types';

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;

  constructor(params: { status: number; code: string; message: string; details?: unknown }) {
    super(params.message);
    this.status = params.status;
    this.code = params.code;
    this.details = params.details;
  }
}

export function createBaseClient(): AxiosInstance {
  return axios.create({
    baseURL: ENV.SERVER_API,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

export function normalizeApiError(error: unknown): ApiClientError {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const status = error.response?.status ?? 0;
    const serverError = error.response?.data.error;

    if (serverError) {
      return new ApiClientError({
        status,
        code: serverError.code,
        message: serverError.message,
        details: serverError.details,
      });
    }

    if (error.code === 'ECONNABORTED') {
      return new ApiClientError({
        status: 0,
        code: 'TIMEOUT',
        message: 'Kết nối quá thời gian chờ. Vui lòng thử lại.',
      });
    }

    if (!error.response) {
      return new ApiClientError({
        status: 0,
        code: 'NETWORK_ERROR',
        message: 'Không thể kết nối máy chủ. Vui lòng kiểm tra mạng.',
      });
    }

    return new ApiClientError({
      status,
      code: 'HTTP_ERROR',
      message: error.message || 'Đã có lỗi xảy ra từ máy chủ.',
    });
  }

  return new ApiClientError({
    status: 0,
    code: 'UNKNOWN_ERROR',
    message: error instanceof Error ? error.message : 'Đã có lỗi không xác định.',
  });
}

export function attachErrorInterceptor(instance: AxiosInstance, onUnauthorized?: () => void): void {
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      const apiError = normalizeApiError(error);

      if (apiError.status === 401 && onUnauthorized) {
        onUnauthorized();
      }

      return Promise.reject(apiError);
    },
  );
}
