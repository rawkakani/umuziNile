# Technical Spec: Deno Upgrade + Hono Migration

## Approach

1. Update `deno.json` to target Deno 2.x with modern config (use `deno.json` imports instead of separate import_map, fix deprecated task syntax).
2. Create `src/server.ts` as new entry point using Hono for HTTP routing.
3. Adapt existing API handlers (`src/_app/landing/api/*.js`) to Hono route handlers while preserving their logic.
4. Replace sauveur framework dependency with direct Hono usage and Deno std/http.
5. Regenerate `deno.lock` and verify startup.

## Files to touch

| Path | Action |
|------|--------|
| `deno.json` | Modify: add `imports` (merge import_map), update tasks syntax (`--watch` flag), add Hono + std deps from JSR |
| `import_map.json` | Delete: consolidate into deno.json |
| `src/server.ts` | Create: new Hono entry point with routes for `/api/*` and static file serving |
| `src/_app/landing/api/get.js` | Modify: export Hono-compatible handler |
| `src/_app/landing/api/post.js` | Modify: export Hono-compatible handler |
| `src/_app/landing/api/hello/post.js` | Modify: export Hono-compatible handler |
| `src/_app/landing/services/index.js` | Modify: update npm imports to use versioned specifiers or JSR equivalents |
| `src/_app/landing/services/@.js` | Modify: same as above |
| `README.md` | Modify: update Deno version reference |

## Data model changes

None.

## Risks

1. **sauveur framework coupling**: The existing handlers rely on sauveur's request shaping (`req`, `data` params). May need adapter layer if signatures differ significantly from Hono's `Context`.
2. **File-based routing loss**: sauveur provides automatic file-based routing. Moving to Hono means manually registering routes in `server.ts`. Could miss routes if not enumerated.
3. **npm:posthtml compatibility**: Services import `npm:posthtml` and `npm:posthtml-custom-elements`. These must work under Deno 2.x—test early.
4. **Static file serving**: Current setup serves from `src/public/`. Hono's `serveStatic` middleware has different path resolution; must configure correctly.

## Testing

- **Manual smoke test**: Run `deno task start`, hit `/api/landing/` (GET/POST), verify JSON responses match existing behavior.
- **Static assets**: Confirm `/public/favicon.png` and `/public/output.css` serve correctly.
- **Add basic test file** `src/server_test.ts`: use `Deno.test` + `@std/testing` to assert Hono app returns 200 on key routes.
- **Run**: `deno test -A` and `deno check src/server.ts` to catch type/import errors.
