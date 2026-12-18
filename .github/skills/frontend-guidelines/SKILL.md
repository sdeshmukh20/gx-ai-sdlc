---
name: frontend-guidelines
description: "Apply approved GX browser frontend guidelines. Use for gx-bank-ui and other React, Vite, TypeScript, Playwright, Gateway, PKCE, and generated SDK work."
user-invocable: false
disable-model-invocation: false
---

# Frontend Developer Guidelines

Applies to `gx-bank-ui` and other browser frontend repositories.

## Project Structure

```text
src/
├── api/
│   └── generated/
├── components/
├── pages/
├── hooks/
├── services/
├── styles/
├── App.tsx
└── main.tsx

scripts/
public/
package.json
vite.config.ts
.env.example
```

## Technology

- Read runtime and package-manager values from `.ai-sdlc/config/constraints.yaml`.
- TypeScript.
- React.
- Vite.
- Playwright.
- Browser-only application.
- REST/JSON through Spring Cloud Gateway.
- Tailwind CSS `3.4.17` is the approved styling implementation for `gx-bank-ui`.
- Keycloak login/registration uses duplicate Tailwind-generated CSS and synchronized design tokens; do not introduce an additional CSS framework or shared runtime package.

## API Contract Usage

- Resolve exact `gx-lib-api-*` Maven artifact versions.
- Extract OpenAPI YAML from the JAR.
- Generate a TypeScript-Axios SDK before build.
- Write generated code to `src/api/generated/`.
- Do not commit generated SDK files.
- Do not handwrite duplicate API models or operation names.
- Fail builds when contract generation or compilation fails.

## Gateway Integration

- Frontend requests use environment-specific Gateway base URLs.
- No direct cross-origin backend service requests.
- Use only approved CORS origins and methods.
- Display loading, HTTP 503, and unknown-route states explicitly.

## Authentication

- Public pages require no login.
- Future protected pages use OIDC Authorization Code Flow with PKCE.
- Do not store OIDC tokens in localStorage unless an approved security design requires it.

## Coding Style

- Functional components and hooks.
- PascalCase component names.
- camelCase variables and functions.
- Keep API calls in API/service modules, not inside unrelated UI components.
- Use TypeScript types for all API and application state boundaries.
- Keep CSS modular and responsive.
- Avoid inline styles for reusable layout.

## Testing

- Vitest or React Testing Library for component tests.
- Playwright for browser integration.
- Verify public route behavior and exact displayed text.
- Verify loading and unavailable-service states.

## Environment

- Use `.env.example`.
- Never commit real secrets.
- Use `VITE_GATEWAY_BASE_URL` for local and deployed Gateway base URLs.

## Logging and Troubleshooting

### Correlation Fields

- Create or reuse `X-Request-ID` for every API call.
- Send `X-Request-ID` through the generated SDK or Axios request configuration.
- Use `user-id=anonymous` until authentication is implemented.
- Include `trace-id` and `span-id` when browser telemetry is enabled.
- Record `component`, `method`, `path`, `status`, `duration-ms`, and `event` for API failures and successes.

### Structured Frontend Format

```json
{
  "timestamp": "2026-12-14T00:00:00Z",
  "level": "INFO",
  "service": "gx-bank-ui",
  "request-id": "uuid",
  "user-id": "anonymous",
  "trace-id": "trace",
  "span-id": "span",
  "component": "DashboardApi",
  "event": "dashboard_message_loaded",
  "status": 200,
  "duration-ms": 42,
  "message": "Dashboard message loaded"
}
```

### Log Levels

- `TRACE`: browser protocol or framework internals only when explicitly enabled.
- `DEBUG`: development timing, generated SDK configuration, API branch decisions, and sanitized request metadata.
- `INFO`: page load, contract/SDK version loaded, successful API operations, and user-visible recovery completion.
- `WARN`: API timeout, retry, stale SDK/contract mismatch warning, degraded service fallback, or repeated 4xx response.
- `ERROR`: SDK mismatch, unhandled React exception, API 5xx, contract generation failure, or browser operation cannot complete.

Never log bearer tokens, authorization headers, cookies, secrets, full response payloads, or personal data. Use stable error codes and include `request-id` in support/error diagnostics when appropriate.
