import app from "./app";
import { env } from "./lib/env";
import { logger } from "./lib/logger";

export default app;

if (env.isProduction && !process.env.NETLIFY) {
  const { serve } = await import("@hono/node-server");
  const { serveStaticFiles } = await import("./lib/vite");
  serveStaticFiles(app);

  const port = parseInt(process.env.PORT || "3000");
  serve({ fetch: app.fetch, port }, () => {
    logger.info("server", `Server running on http://localhost:${port}/`);
  });
}
