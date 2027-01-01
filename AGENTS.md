# AGENTS.md — LokiraStore

## 1. Qué es este proyecto y stack

E-commerce mobile-first de indumentaria con variantes (talle/color), galería en Cloudinary y cierre de pedidos por WhatsApp.

- **Monorepo (`npm workspaces`):**
  - `packages/shared` (`@lokira/shared`): schemas de Zod v4 y tipos TypeScript compartidos.
  - `apps/api` (`@lokira/api`): Node 22+ · Express 5 · Mongoose 9 · TypeScript (ESM).
  - `apps/web` (`@lokira/web`): React 19 · Vite · Tailwind CSS v4 · TypeScript.
- **Requerimientos de negocio:** ver `docs/requerimientos.md`.
- **Decisiones de arquitectura y AppSec:** ver `docs/architecture.md`.

## 2. Comandos útiles

_(En Windows PowerShell, usar `npm.cmd` si `npm.ps1` está bloqueado por ExecutionPolicy)._

- `npm run typecheck` — compila `@lokira/shared` y valida tipos en todo el monorepo.
- `npm run lint` — corre ESLint (JS, TypeScript y React) en todo el monorepo.
- `npm run format` / `npm run format:check` — formatea o verifica el estilo con Prettier.
- `npm test` — compila `@lokira/shared` y corre la suite de tests con Vitest.
- `npm run build` — build completo (`shared`, `api`, `web`).
- `npm run dev:api` / `npm run dev:web` — levanta backend o frontend en desarrollo.

## 3. Arquitectura y convenciones

- **Idioma (Inglés en código / Español en UX):**
  - Todo el código fuente va en **inglés**: nombres de archivos, carpetas, variables, funciones, modelos (`Product`, `Category`, `Order`, `User`), rutas (`/api/products`, `/api/orders`), variables de entorno, tests, commits y workflows de CI.
  - Todo lo visible para clientas y administración va en **español**: UI de la tienda, panel `/admin`, etiquetas de estado (`ORDER_STATUS_LABELS`), mensajes de error al usuario, texto de WhatsApp y alertas de Telegram.
- **Backend por capas (`apps/api/src/modules/<domain>`):**
  - `*.routes.ts`: endpoints + middlewares (`authenticate`, `requireAdmin`, rate-limit, validación Zod).
  - `*.controller.ts`: solo entrada/salida HTTP (`req` / `res`).
  - `*.service.ts`: lógica de negocio, cálculo de totales y transacciones de stock.
  - `*.model.ts`: esquemas e índices de Mongoose.
- `app.ts` arma Express (`createApp()`) sin abrir puerto; `server.ts` hace `app.listen()`.
- Respuestas de error siempre con formato `{ "error": "mensaje en español", "details"?: ... }`.
- **TypeScript pragmático:** preferir `interface`/`type` claros y derivar tipos desde Zod (`z.infer`). Evitar genéricos o tipos crípticos innecesarios.
- **Commits:** Conventional Commits en inglés (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `ci:`).

## 4. Límites negativos (NO hacer)

- NO leer, mostrar ni commitear archivos `.env` reales (solo actualizar `.env.example` con claves vacías).
- NO pasar `req.body` directo a Mongoose sin validarlo antes con Zod (evitar Mass Assignment / NoSQLi).
- NO dejar rutas de escritura de categorías, productos, uploads o gestión de pedidos sin `[authenticate, requireAdmin]`.
- NO hacer `DELETE` físico de productos: usar borrado lógico (`isActive: false`) para no romper pedidos históricos.
- NO confiar en precios ni totales enviados desde el frontend: siempre recalcular en servidor.
- NO usar `try/catch` innecesarios en rutas async de Express 5 (los errores van al error handler central).
- NO usar `{ new: true }` en `findByIdAndUpdate` (deprecado en Mongoose 9): usar `{ returnDocument: "after", runValidators: true }`.
- NO instalar librerías nuevas sin consultarlo primero.

## 5. Forma de trabajo con agentes

- **Modo mentor / pair programming:** no crear ni editar archivos ni mover tarjetas en Linear sin confirmación explícita.
- Explicar el _porqué_ de cada cambio o concepto nuevo de TypeScript/Tailwind.
- Antes de dar una tarea por terminada: listar archivos tocados y verificar que `npm run typecheck` (y `lint`/`test` cuando estén) pasen en verde.
