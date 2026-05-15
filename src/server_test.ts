import { assertEquals } from "@std/assert";
import { Hono } from "@hono/hono";
import type { ContentfulStatusCode } from "@hono/hono/utils/http-status";

// Import API handlers
import landingGet from "./_app/landing/api/get.js";
import landingPost from "./_app/landing/api/post.js";
import helloPost from "./_app/landing/api/hello/post.js";

// Create app for testing (mirrors server.ts)
function createApp(): Hono {
    const app = new Hono();

    app.get("/api/landing", async (c) => {
        const result = await landingGet(c.req.raw);
        const status = (result.status || 200) as ContentfulStatusCode;
        return c.json(result, status);
    });

    app.post("/api/landing", async (c) => {
        const data = await c.req.json().catch(() => ({}));
        const result = await landingPost(c.req.raw, data);
        const status = (result.status || 200) as ContentfulStatusCode;
        return c.json(result, status);
    });

    app.post("/api/landing/hello", async (c) => {
        const data = await c.req.json().catch(() => ({}));
        const result = await helloPost(c.req.raw, data);
        const status = (result.status || 200) as ContentfulStatusCode;
        return c.json(result, status);
    });

    app.get("/", (c) => {
        return c.json({ message: "Welcome to F.R.A.M.E API" });
    });

    return app;
}

Deno.test("GET / returns welcome message", async () => {
    const app = createApp();
    const res = await app.request("/");
    assertEquals(res.status, 200);
    const body = await res.json();
    assertEquals(body.message, "Welcome to F.R.A.M.E API");
});

Deno.test("GET /api/landing returns 200", async () => {
    const app = createApp();
    const res = await app.request("/api/landing");
    assertEquals(res.status, 200);
    const body = await res.json();
    assertEquals(body.status, 200);
});

Deno.test("POST /api/landing returns 200 with data", async () => {
    const app = createApp();
    const res = await app.request("/api/landing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ test: "value" }),
    });
    assertEquals(res.status, 200);
    const body = await res.json();
    assertEquals(body.status, 200);
    assertEquals(body.data.test, "value");
});

Deno.test("POST /api/landing/hello returns 200", async () => {
    const app = createApp();
    const res = await app.request("/api/landing/hello", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ greeting: "hello" }),
    });
    assertEquals(res.status, 200);
    const body = await res.json();
    assertEquals(body.status, 200);
});

Deno.test("Unknown route returns 404", async () => {
    const app = createApp();
    app.notFound((c) => c.json({ error: "Not Found" }, 404));
    const res = await app.request("/unknown/route");
    assertEquals(res.status, 404);
    const body = await res.json();
    assertEquals(body.error, "Not Found");
});
