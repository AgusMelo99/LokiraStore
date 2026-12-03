import cors from "cors";
import express, { type Express } from "express";
import { type HealthResponse, healthResponseSchema } from "@lokira/shared";

/**
 * Creates and configures the Express app without binding a port.
 * Allows in-memory integration testing with Supertest and serverless deployment.
 */
export function createApp(): Express {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: "100kb" }));

  app.get("/api/health", (_req, res) => {
    const payload: HealthResponse = healthResponseSchema.parse({
      ok: true,
      service: "lokira-api",
      version: "0.1.0"
    });

    res.json(payload);
  });

  return app;
}
