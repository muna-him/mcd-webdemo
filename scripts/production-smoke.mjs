const baseUrl = (process.env.SMOKE_URL || "").replace(/\/$/, "");

if (!baseUrl) {
  console.error("SMOKE_URL is required, for example https://example.com");
  process.exit(1);
}

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/contact",
  "/blog",
  "/faq",
  "/careers",
  "/testimonials",
  "/gallery",
  "/login",
];

async function checkRoute(route) {
  const response = await fetch(`${baseUrl}${route}`, { redirect: "manual" });
  const contentType = response.headers.get("content-type") || "";
  if (response.status !== 200 || !contentType.includes("text/html")) {
    throw new Error(`${route}: expected HTML 200, received ${response.status} ${contentType}`);
  }
  console.log(`PASS ${route}`);
}

async function checkHealth() {
  const response = await fetch(`${baseUrl}/api/health`);
  const body = await response.json();
  if (
    response.status !== 200 ||
    body.ok !== true ||
    body.rateLimitBackend !== "upstash" ||
    body.database !== "ready"
  ) {
    throw new Error(`health: not ready (${response.status}) ${JSON.stringify(body)}`);
  }
  console.log("PASS /api/health");
}

try {
  await checkHealth();
  for (const route of publicRoutes) await checkRoute(route);
  console.log(`Production smoke test passed for ${baseUrl}`);
} catch (error) {
  console.error(`Production smoke test failed: ${error.message}`);
  process.exit(1);
}
