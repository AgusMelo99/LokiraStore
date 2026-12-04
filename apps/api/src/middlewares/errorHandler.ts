import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../utils/appError.js";

function isMongoDuplicateError(err: unknown): err is { code: number } {
  return typeof err === "object" && err !== null && "code" in err && err.code === 11000;
}

export function notFoundHandler(_req: Request, _res: Response, next: NextFunction): void {
  next(new AppError(404, "Ruta no encontrada"));
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: "Datos inválidos",
      details: err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message
      }))
    });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.message,
      ...(err.details !== undefined ? { details: err.details } : {})
    });
    return;
  }

  if (isMongoDuplicateError(err)) {
    res.status(409).json({ error: "El registro ya existe" });
    return;
  }

  if (err instanceof Error) {
    if (err.name === "ValidationError") {
      res.status(400).json({ error: err.message });
      return;
    }
    if (err.name === "CastError") {
      res.status(400).json({ error: "ID con formato inválido" });
      return;
    }
  }

  if (process.env.NODE_ENV !== "test") {
    console.error("Unhandled server error:", err);
  }

  res.status(500).json({ error: "Error interno del servidor" });
}
