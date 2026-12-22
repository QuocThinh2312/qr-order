export interface ApiSuccessResponse<T> {
  success: boolean;
  data: T;
  meta?: unknown;
}

export interface ApiErrorPayload {
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiErrorResponse {
  success: false;
  error: ApiErrorPayload;
}
