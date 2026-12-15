# Frontend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Scope

`gx-bank-ui` provides the public React/Vite dashboard and displays the exact approved message.

## Runtime and Repository

- Repository: `gx-bank-ui`
- Runtime and build values: read `.ai-sdlc/config/constraints.yaml`.
- Nginx static serving
- Host port: 5173

## API Contract

- Contract artifact: `com.gx:gx-lib-api-account:1.0.0`
- JAR resource: `openapi/gx-api-account.yaml`
- Frontend generator: read `.ai-sdlc/config/constraints.yaml`.
- Generated SDK: `src/api/generated/`
- Do not commit generated SDK sources.
- Fail builds when contract resolution or SDK compilation fails.

## Gateway Integration

- Gateway base URL: `http://localhost:8080` locally.
- Public endpoint: `GET /api/public/dashboard-message`.
- Gateway owns CORS; frontend sends only approved origins and methods.

## Logging and Correlation

- Create or reuse `X-Request-ID` for API calls.
- Send `request-id` and `user-id=anonymous` in structured frontend events.
- Include component, status, duration, event, trace, and span fields when telemetry is enabled.
- Never log tokens, secrets, cookies, or personal data.

## Testing

- Vitest/React Testing Library for components.
- Playwright for browser integration.
- Verify exact message text and unavailable-service behavior.

## Observability Status

Grafana and browser observability implementation are excluded until certificate resolution and explicit architecture approval.
