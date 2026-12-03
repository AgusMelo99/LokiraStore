import { z } from "zod";

/**
 * Estados válidos de un pedido en LokiraStore y sus transiciones permitidas.
 * Compartido entre Backend (reglas de negocio) y Frontend (botones del panel Admin).
 */
export const ESTADOS_PEDIDO = [
  "pendiente",
  "confirmado",
  "entregado",
  "cancelado"
] as const;

export const estadoPedidoSchema = z.enum(ESTADOS_PEDIDO);

// z.infer genera automáticamente el tipo TypeScript:
// "pendiente" | "confirmado" | "entregado" | "cancelado"
export type EstadoPedido = z.infer<typeof estadoPedidoSchema>;

export const TRANSICIONES_PEDIDO: Record<EstadoPedido, readonly EstadoPedido[]> = {
  pendiente: ["confirmado", "cancelado"],
  confirmado: ["entregado", "cancelado"],
  entregado: [],
  cancelado: []
};

/**
 * Schema compartido de respuesta de salud de la API (/api/health).
 */
export const healthResponseSchema = z.object({
  ok: z.boolean(),
  servicio: z.string(),
  version: z.string()
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;
