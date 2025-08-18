import { StatusCodes } from "http-status-codes";
export type ErrorShape = { success: false; error: { code: string; message: string; details?: unknown; path?: string; requestId?: string } };
export class AppError extends Error { statusCode: number; code: string; details?: unknown;
  constructor(code: string, message: string, statusCode: number = StatusCodes.BAD_REQUEST, details?: unknown){ super(message); this.code=code; this.statusCode=statusCode; this.details=details; } }
export function errorResponse(err: AppError | Error, path?: string, requestId?: string): ErrorShape {
  if (err instanceof AppError) { return { success: false, error: { code: err.code, message: err.message, details: err.details, path, requestId } }; }
  return { success: false, error: { code: "INTERNAL_ERROR", message: err.message, path, requestId } };
}
