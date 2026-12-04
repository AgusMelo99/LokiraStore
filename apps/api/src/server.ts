import { createApp } from "./app.js";
import { connectDB } from "./config/db.js";
import { loadEnv } from "./config/env.js";

async function startServer(): Promise<void> {
  const env = loadEnv();
  await connectDB(env.MONGO_URI);

  const app = createApp({ corsOrigins: env.CORS_ORIGINS });

  app.listen(env.PORT, () => {
    console.log(`LokiraStore API running on http://localhost:${env.PORT}`);
  });
}

startServer().catch((error: unknown) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
