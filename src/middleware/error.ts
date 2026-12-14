import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";

export function notFound(_req: Request, res: Response) {
  res.status(404).json({ message: "Not found" });
}

// Express 5 forwards rejected promises from async handlers here automatically.
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) return res.status(err.statusCode).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
}
