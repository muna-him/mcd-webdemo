import app from "../../api/app";

export default async (request: Request) => {
  return app.fetch(request);
};

export const config = {
  path: "/api/*",
};
