import { ErrorRequestHandler, NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../types/api';

export enum ErrorStatus {
  BAD_REQUEST = 400,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500
}

export function isError(value: unknown): value is Error {
  return value instanceof Error;
}

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const message = isError(error) ? error.message : 'An unknown server error occurred';
  const response: ApiResponse<null> = {
    success: false,
    message,
    data: null
  };

  res.status(ErrorStatus.INTERNAL_SERVER_ERROR).json(response);
};
