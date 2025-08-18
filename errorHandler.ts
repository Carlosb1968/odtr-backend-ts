import { NextFunction, Request, Response } from "express";
import { AppError, errorResponse } from "../utils/errors.js";
export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction){
  const status = err instanceof AppError ? err.statusCode : 500;
  const body = errorResponse(err, req.path, req.headers["x-request-id"]?.toString());
  res.status(status).json(body);
}
