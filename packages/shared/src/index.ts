import { z } from "zod";

/**
 * Valid order statuses and allowed state transitions for LokiraStore.
 * Shared across backend (domain rules) and frontend (admin panel actions).
 */
export const ORDER_STATUSES = ["pending", "confirmed", "delivered", "cancelled"] as const;

export const orderStatusSchema = z.enum(ORDER_STATUSES);

// z.infer derives the TypeScript union type automatically:
// "pending" | "confirmed" | "delivered" | "cancelled"
export type OrderStatus = z.infer<typeof orderStatusSchema>;

export const ORDER_STATUS_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["delivered", "cancelled"],
  delivered: [],
  cancelled: []
};

/**
 * User-facing Spanish labels for each order status.
 */
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pendiente",
  confirmed: "Confirmado",
  delivered: "Entregado",
  cancelled: "Cancelado"
};

/**
 * Shared response schema for GET /api/health.
 */
export const healthResponseSchema = z.object({
  ok: z.boolean(),
  service: z.string(),
  version: z.string()
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;
