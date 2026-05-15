import { Hono } from "@hono/hono";
import type { ContentfulStatusCode } from "@hono/hono/utils/http-status";
import { serveStatic } from "@hono/hono/deno";

// Import API handlers
import landingGet from "./_app/landing/api/get.js";
import landingPost from "./_app/landing/api/post.js";
import helloPost from "./_app/landing/api/hello/post.js";

const app = new Hono();

// Static file serving from public directory
app.use("/public/*", serveStatic({ root: "./src/" }));

// API Routes
// GET /api/landing/
app.get("/api/landing", async (c) => {
    const result = await landingGet(c.req.raw);
    const status = (result.status || 200) as ContentfulStatusCode;
    return c.json(result, status);
});

// POST /api/landing/
app.post("/api/landing", async (c) => {
    const data = await c.req.json().catch(() => ({}));
    const result = await landingPost(c.req.raw, data);
    const status = (result.status || 200) as ContentfulStatusCode;
    return c.json(result, status);
});

// POST /api/landing/hello
app.post("/api/landing/hello", async (c) => {
    const data = await c.req.json().catch(() => ({}));
    const result = await helloPost(c.req.raw, data);
    const status = (result.status || 200) as ContentfulStatusCode;
    return c.json(result, status);
});

// Root route
app.get("/", (c) => {
    return c.json({ message: "Welcome to F.R.A.M.E API" });
});

// 404 handler
app.notFound((c) => {
    return c.json({ error: "Not Found" }, 404);
});

// Error handler
app.onError((err, c) => {
    console.error("Server error:", err);
    return c.json({ error: "Internal Server Error" }, 500);
});

const port = parseInt(Deno.env.get("PORT") || "8000");
console.log(`Server running on http://localhost:${port}`);

Deno.serve({ port }, app.fetch);
