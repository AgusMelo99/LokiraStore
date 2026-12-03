import request from "supertest";
import { describe, expect, it } from "vitest";
import { crearApp } from "../src/app.js";

describe("GET /api/health", () => {
  it("responde 200 con el estado del servicio", async () => {
    const app = crearApp();
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      ok: true,
      servicio: "lokira-api",
      version: "0.1.0"
    });
  });
});
