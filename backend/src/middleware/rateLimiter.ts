import rateLimit from "express-rate-limit";
import { sendError } from "../utils/response";
import { Response } from "express";

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res: Response) => {
    sendError(res, "Too many requests. Please try again in 15 minutes.", 429);
  },
});

export const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res: Response) => {
    sendError(res, "Too many requests. Slow down!", 429);
  },
});
