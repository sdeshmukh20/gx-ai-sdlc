# Architecture Overview

- Requirement ID: requirement-001
- Architecture Version: architecture-v1
- Status: draft

## Project Summary

Build a browser-visible GX Bank home-page dashboard that anonymously displays `Hello, this is GX Bank`.

## Architectural Summary

- React/Vite browser application.
- Spring Cloud Gateway is the browser-facing backend entry point.
- A small REST/JSON backend service supplies a static public message.
- No OIDC login or bearer token is required for the public message route.
- Docker Compose provides local deployment.
- No database is required for the static message.
- OpenTelemetry, Micrometer, and Grafana provide observability where available.

## Requirements Traceability

| Requirement ID | Architecture Decision | Document |
|---|---|---|
| FR-001 | Home route renders the approved public message. | frontend.md |
| FR-002 | Frontend calls a Gateway-routed REST endpoint. | backend.md, frontend.md |
| FR-003 | Message is static until deployment. | backend.md |
| NFR-001 | Public route bypasses authentication. | backend.md |

## Component Map

- Infrastructure: `infra.md`
- Backend: `backend.md`
- Frontend: `frontend.md`

## Cross-Layer Integration

The browser calls the Spring Cloud Gateway from the React home page. Gateway routes the public request to the backend message API. The backend returns a static REST/JSON response. Docker Compose hosts the frontend, Gateway, backend, Keycloak, and observability services.

## Dependency Compatibility

Project constraints are read from `.ai-sdlc/config/constraints.yaml`. No requested version has been substituted.

## Risks

- Public route must be explicitly excluded from bearer-token enforcement.
- Keycloak can remain available without adding authentication to requirement-001.
- Avoid adding MySQL unless persistence is introduced by an approved requirement.

## Open Questions

None.

## Approval

- Status: pending
- Approved by:
- Approved at:
