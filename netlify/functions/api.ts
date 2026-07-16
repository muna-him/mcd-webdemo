import type { Context } from "@netlify/functions";
import app from "../../api/app";

export default async (request: Request, context: Context) => {
  return app.fetch(request);
};

export const config = {
  path: "/api/*",
};
