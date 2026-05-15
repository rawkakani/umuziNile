## 2026-05-15 — Verify Deno 2.x + Hono upgrade completion

### Summary
Verified that the Deno 2.x + Hono migration is complete and working. Deno 2.7.14 is running, all 5 tests pass, type checking succeeds, and the server starts correctly. No additional changes were needed — the implementation from the prior session is fully functional.

### Worked on
- Verification only — no code changes needed. All files from prior session are correct.

### Tricks + pitfalls discovered
- (none this session)

### Decisions + why
- Confirmed existing implementation meets all spec requirements without modifications.

### Wishing to work on next
- Extract `createApp()` from server.ts into shared module to eliminate duplication with server_test.ts
- Add CI workflow for automated testing on push

### Open issues / known bugs
- None. All success criteria met.

---

## 2026-05-15 — Upgrade to Deno 2.x with Hono HTTP framework

### Summary
Completed migration from old Deno + sauveur framework to Deno 2.7.14 with Hono for HTTP routing. The server starts successfully, all 5 tests pass, and existing API endpoints continue to function. The import_map.json was consolidated into deno.json, and npm dependencies now use explicit version specifiers.

### Worked on
- `deno.json` — merged import_map.json imports, added Hono/std JSR deps, updated tasks with modern `--watch` flag syntax
- `import_map.json` — deleted (contents merged into deno.json)
- `src/server.ts` — new Hono-based entry point with routes for `/`, `/api/landing`, `/api/landing/hello`, static file serving, 404/error handlers
- `src/server_test.ts` — new test file with 5 Deno.test cases covering all routes
- `src/_app/landing/services/index.js` — fixed npm:posthtml-custom-elements version from 1.0.4 to 1.0.0 (only version that exists)
- `src/_app/landing/services/@.js` — same version fix
- `README.md` — updated to reference Deno 2.x
- `deno.lock` — regenerated with all current dependencies

### Tricks + pitfalls discovered
- `npm:posthtml-custom-elements@1.0.4` does not exist on npm registry — only 1.0.0 is published. Previous version specifier was invalid.
- Old Deno used `-watch` (single dash); Deno 2.x requires `--watch` (double dash)
- Old sauveur framework provided file-based routing automatically; Hono requires manual route registration in server.ts

### Decisions + why
- Used JSR imports (`jsr:@hono/hono@^4`) instead of deno.land/x — JSR is the modern standard for Deno packages
- Kept API handler signatures unchanged (`req, data` params) — minimizes changes to existing handler logic
- Added `ContentfulStatusCode` type cast for status codes — Hono is strict about valid HTTP status values

### Wishing to work on next
- Extract createApp() from both server.ts and server_test.ts to avoid duplication
- Add integration tests that actually start the server and hit endpoints via HTTP
- Consider adding middleware for logging, CORS, or request validation

### Open issues / known bugs
- None identified. All tests pass, type checks succeed, server starts correctly.
