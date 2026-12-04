import cors from "cors";
import express, { type Express } from "express";
import helmet from "helmet";
import { type HealthResponse, healthResponseSchema } from "@lokira/shared";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";
import { apiRateLimiter } from "./middlewares/rateLimit.js";
import { AppError } from "./utils/appError.js";

export interface AppOptions {
  corsOrigins?: string[];
  enableRateLimit?: boolean;
}

export function createApp(options: AppOptions = {}): Express {
  const { corsOrigins = ["http://localhost:5173"], enableRateLimit = true } = options;
  const app = express();

  // Seguridad HTTP y tamaño máximo de JSON
  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        // Requests sin header Origin (ej. curl, Supertest, server-to-server)
        if (!origin || corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new AppError(403, "Origen no permitido por CORS"));
      }
    })
  );
  app.use(express.json({ limit: "100kb" }));

  if (enableRateLimit) {
    app.use("/api", apiRateLimiter);
  }

  app.get("/api/health", (_req, res) => {
    const payload: HealthResponse = healthResponseSchema.parse({
      ok: true,
      service: "lokira-api",
      version: "0.1.0"
    });

    res.json(payload);
  });

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
