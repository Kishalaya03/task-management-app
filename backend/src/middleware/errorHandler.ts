import { Request, Response, NextFunction } from "express";
import { config } from "../config/env";
import { sendError } from "../utils/response";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  console.error(`[${new Date().toISOString()}] ERROR: ${err.message}`);
  if (config.isDev) console.error(err.stack);

  if (err.constructor.name === "PrismaClientKnownRequestError") {
    sendError(res, "Database operation failed", 400);
    return;
  }

  sendError(res, config.isDev ? err.message : "Internal server error", 500);
}

export function notFound(req: Request, res: Response): void {
  sendError(res, `Route ${req.originalUrl} not found`, 404);
}
