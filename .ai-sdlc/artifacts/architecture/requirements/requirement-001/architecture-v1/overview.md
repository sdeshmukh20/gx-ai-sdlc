# Architecture Overview

- Requirement ID: requirement-001
- Architecture Version: architecture-v1
- Status: draft

## Project Summary

Build `gx-bank-ui`, a browser-visible GX Bank home-page dashboard that anonymously displays `Hello, this is GX Bank`.

## Repository Map

- Frontend repository: `gx-bank-ui`
- Gateway repository: `gx-gateway`
- Backend repository: `gx-account-service`
- Infrastructure repository: `gx-infra`

Every application repository uses the `gx-` name prefix.

## Architectural Summary

- `gx-bank-ui`: React/Vite/TypeScript/Nginx frontend.
- `gx-gateway`: Spring Cloud Gateway is the only browser-facing backend entry point.
- `gx-account-service`: REST/JSON backend service supplies the static public message.
- No OIDC login or bearer token is required for the public message route.
- Docker Compose deployment is managed from `gx-infra`.
- No MySQL or persistence service is required for requirement-001.
- Micrometer, OpenTelemetry, Prometheus, Tempo, and Grafana provide local observability.

## Requirements Traceability

| Requirement ID | Architecture Decision | Document |
|---|---|---|
| FR-001 | Home route renders the approved public message. | frontend.md |
| FR-002 | Frontend calls a Gateway-routed REST endpoint. | backend.md, frontend.md |
| FR-003 | Message is static in backend configuration until redeployment. | backend.md |
| NFR-001 | Public route bypasses authentication across environments. | backend.md |

## Component Map

- Infrastructure: `infra.md`
- Backend: `backend.md`
- Frontend: `frontend.md`

## Cross-Layer Integration

The browser loads `/` from `gx-bank-ui` and calls `GET /api/public/dashboard-message` through `gx-gateway`. Gateway routes the public request to `gx-account-service`. The backend returns a static REST/JSON response. `gx-infra` coordinates the local Docker Compose stack.

## Dependency Compatibility

Project constraints are read from `.ai-sdlc/config/constraints.yaml`. No requested version has been substituted.

## Confirmed Decisions

- Public API: `GET /api/public/dashboard-message`
- Success response: HTTP 200 and `{"message":"Hello, this is GX Bank"}`
- Message source: backend `application.yml`
- Cache behavior: `no-store`
- CORS: environment-specific frontend origins, `GET` and `OPTIONS`
- Host ports: frontend 5173, Gateway 8080, backend 8081, Grafana 3000
- Keycloak: deferred for requirement-001
- MySQL: not included
- Observability: Micrometer, OpenTelemetry OTLP HTTP 4318, Prometheus, Tempo, Grafana

## Risks

- Public route configuration must explicitly bypass bearer-token enforcement.
- Backend and observability ports must not be published to the host unless explicitly required.
- Grafana, Prometheus, Tempo, and OTLP collector configuration must be reproducible in `gx-infra`.

## Open Questions

None for architecture-v1.

## Approval

- Status: pending
- Approved by:
- Approved at:
