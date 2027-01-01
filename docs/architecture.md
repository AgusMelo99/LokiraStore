# Arquitectura y Decisiones Técnicas — LokiraStore

> Documento vivo del proyecto. Registra la estructura del sistema y las decisiones clave de arquitectura y AppSec tomadas en cada fase, junto con su justificación técnica.

---

## 1. Visión general del monorepo

LokiraStore usa `npm workspaces` con tres paquetes desacoplados:

- `packages/shared` (`@lokira/shared`): esquemas de validación con **Zod v4** y tipos TypeScript derivados (`z.infer`) compartidos entre backend y frontend, más constantes de dominio (ej. estados y transiciones válidas de pedidos) y etiquetas en español para UX.
- `apps/api` (`@lokira/api`): API REST en **Node 22+ · Express 5 · Mongoose 9 · TypeScript (ESM)**.
  - Estructura modular por dominio en `apps/api/src/modules/<domain>`:
    - `*.routes.ts`: definición de endpoints y middlewares (`authenticate`, `requireAdmin`, rate-limit, validación Zod).
    - `*.controller.ts`: capa HTTP pura (`req` / `res`).
    - `*.service.ts`: reglas de negocio, cálculos de totales y transacciones de stock.
    - `*.model.ts`: esquemas e índices de Mongoose.
- `apps/web` (`@lokira/web`): SPA mobile-first en **React 19 · Vite · Tailwind CSS v4 · TypeScript**.

---

## 2. Registro de decisiones (ADRs)

### ADR-001 — Contratos compartidos con Zod v4 en `@lokira/shared`

- **Decisión:** definir validaciones de entrada/salida y enums de dominio en `@lokira/shared` con Zod v4 (`^4.6.7`), derivando los tipos TS con `z.infer`.
- **Por qué:** evita duplicar tipos y validaciones entre backend y frontend, garantiza fail-fast ante payloads inválidos y previene Mass Assignment al filtrar campos desconocidos antes de llegar a Mongoose.
- **Detalle técnico (Zod v4):** los errores exponen `err.issues` (en lugar del alias heredado `err.errors`).

### ADR-002 — Inglés en código, español en UX

- **Decisión:** nombres de archivos, modelos (`User`, `Category`, `Product`, `Order`), rutas (`/api/...`), variables de entorno, tests, commits y CI van en inglés; toda respuesta visible al usuario, etiquetas de UI, mensajes de error y textos de WhatsApp/Telegram van en español.
- **Por qué:** alinea el código con estándares internacionales y librerías del ecosistema manteniendo una experiencia natural para clientas y administración.

### ADR-003 — Inyección de dependencias pura en el arranque de `apps/api` (`[1.1]`)

- **Decisión:** separar `app.ts` (`createApp(options)` sin `listen`), `config/env.ts` (`loadEnv(source)`), `config/db.ts` (`connectDB(mongoUri)`) y `server.ts` (punto de entrada que ensambla todo).
- **Por qué:** permite instanciar la app en Vitest + Supertest con configuraciones explícitas (orígenes CORS, rate limiting activado/desactivado, secretos de prueba) sin depender de un archivo `.env` local ni de estado global implícito.
- **Validación fail-fast:** `loadEnv` valida variables críticas al iniciar (`MONGO_URI`, `JWT_SECRET` de al menos 32 caracteres, `CORS_ORIGINS`) y aborta el proceso inmediatamente si falta alguna o tiene formato inválido.

### ADR-004 — Convenciones propias de Express 5 (`[1.1]`)

- **Decisión:**
  1. En `middlewares/validate.ts`, los valores parseados de `params` y `query` se guardan en `res.locals.params` y `res.locals.query` (mientras que `body` se reasigna en `req.body`).
  2. Las rutas async no usan bloques `try/catch` repetitivos.
- **Por qué:** en Express 5, `req.query` es una propiedad getter de solo lectura (intentar sobrescribirla lanza un `TypeError`) y las promesas rechazadas en handlers async se propagan automáticamente al `errorHandler` central.

### ADR-005 — Capa base de AppSec y manejo centralizado de errores (`[1.1]`)

- **Decisión:** aplicar defensa en profundidad desde el núcleo HTTP:
  - `helmet()` para headers de seguridad y ocultamiento de `X-Powered-By`.
  - CORS estricto por lista blanca (`CORS_ORIGINS`), rechazando orígenes desconocidos con `403`.
  - Límite de payload JSON en `100kb` (`express.json({ limit: "100kb" })`) para mitigar DoS por cuerpos grandes.
  - Rate limiters diferenciados en `middlewares/rateLimit.ts`: general (`/api`, 120 req/min), login (`authRateLimiter`, 5 intentos / 15 min) y pedidos (`orderRateLimiter`, 5 / 15 min).
  - `AppError` + `errorHandler` centralizado con contrato uniforme `{ error: string, details?: ... }`, traduciendo errores de Zod (`400`), duplicados de Mongo `11000` (`409`), `ValidationError`/`CastError` (`400`) y ocultando detalles internos en `500`.
- **Por qué:** asegura controles consistentes en todos los endpoints futuros y evita filtrar stack traces o detalles internos de infraestructura al cliente.

### ADR-006 — Calidad automatizada y AppSec en CI/CD (`[0.3]` y `[0.4]`)

- **Decisión:**
  - Local (Husky): `pre-commit` ejecuta `lint`, `format:check` y `typecheck`; `commit-msg` valida Conventional Commits con Commitlint (título ≤ 100 caracteres).
  - Remoto (GitHub Actions): ejecuta lint, format check, typecheck, suite Vitest, `npm audit` y escaneo de secretos con el binario oficial de **Gitleaks** (`gitleaks git --redact --verbose`).
- **Por qué:** bloquea regresiones de tipos, estilo y fuga accidental de credenciales antes de que entren al historial principal.

---

## 3. Convención de actualización

Al cerrar cada tarjeta de implementación (`[1.2]`, `[1.3]`, `[1.4]`, etc.), agregar aquí un ADR conciso por cada decisión técnica o de seguridad relevante introducida en ese módulo.
