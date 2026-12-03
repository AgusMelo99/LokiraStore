import cors from "cors";
import express, { type Express } from "express";
import { type HealthResponse, healthResponseSchema } from "@lokira/shared";

/**
 * Crea y configura la instancia de Express sin abrir el puerto.
 * Esto permite testear la API con Supertest en memoria y desplegarla en Vercel Functions.
 */
export function crearApp(): Express {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: "100kb" }));

  app.get("/api/health", (_req, res) => {
    const payload: HealthResponse = healthResponseSchema.parse({
      ok: true,
      servicio: "lokira-api",
      version: "0.1.0"
    });

    res.json(payload);
  });

  return app;
}
