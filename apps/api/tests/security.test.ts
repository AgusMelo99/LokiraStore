import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { loadEnv } from "../src/config/env.js";

describe("Security and core middlewares", () => {
  it("sets Helmet security headers and hides X-Powered-By", async () => {
    const app = createApp();
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.headers["x-content-type-options"]).toBe("nosniff");
    expect(res.headers["x-powered-by"]).toBeUndefined();
  });

  it("allows configured CORS origins and blocks unknown ones with 403", async () => {
    const app = createApp({ corsOrigins: ["https://lokirastore.vercel.app"] });

    const allowed = await request(app)
      .get("/api/health")
      .set("Origin", "https://lokirastore.vercel.app");
    expect(allowed.status).toBe(200);
    expect(allowed.headers["access-control-allow-origin"]).toBe("https://lokirastore.vercel.app");

    const blocked = await request(app).get("/api/health").set("Origin", "https://evil.example.com");
    expect(blocked.status).toBe(403);
    expect(blocked.body).toEqual({ error: "Origen no permitido por CORS" });
  });

  it("returns 404 JSON for unknown routes", async () => {
    const app = createApp();
    const res = await request(app).get("/api/does-not-exist");

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Ruta no encontrada" });
  });

  it("validates environment variables fail-fast with loadEnv", () => {
    expect(() => loadEnv({ MONGO_URI: "", JWT_SECRET: "short" })).toThrow(
      /Invalid environment variables/
    );

    const parsed = loadEnv({
      MONGO_URI: "mongodb://127.0.0.1:27017/lokira",
      JWT_SECRET: "a-very-strong-secret-key-with-more-than-32-chars",
      CORS_ORIGINS: "http://localhost:5173, https://lokirastore.vercel.app"
    });

    expect(parsed.PORT).toBe(3000);
    expect(parsed.CORS_ORIGINS).toEqual([
      "http://localhost:5173",
      "https://lokirastore.vercel.app"
    ]);
  });
});
