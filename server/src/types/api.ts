export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export type ApiError = {
  readonly code?: string;
  readonly message: string;
};
