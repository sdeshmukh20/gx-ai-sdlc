# Architecture Overview

- Requirement ID: requirement-001
- Architecture Version: architecture-v1
- Status: draft

## Project Summary

Build `gx-bank-ui`, a browser-visible GX Bank home-page dashboard that anonymously displays `Hello, this is GX Bank`.

## Repository Map

- Frontend repository: `gx-bank-ui`
- Gateway repository: `gx-gateway`
- Backend API repository: `gx-api-account`
- API contract library repository: `gx-lib-api-account`
- Infrastructure repository: `gx-infra`

## Architectural Summary

- `gx-bank-ui`: React/Vite/TypeScript/Nginx frontend with a generated HTTP client SDK.
- `gx-gateway`: Spring Cloud Gateway is the only browser-facing backend entry point.
- `gx-api-account`: REST/JSON backend service implements interfaces generated from the shared OpenAPI contract.
- `gx-lib-api-account`: Maven JAR library contains and packages the versioned OpenAPI specification.
- `gx-bank-ui` and `gx-api-account` consume the same OpenAPI contract source.
- No OIDC login or bearer token is required for the public message route.
- Docker Compose deployment is managed from `gx-infra`.
- No MySQL or persistence service is required for requirement-001.
- Micrometer, OpenTelemetry, Prometheus, Tempo, and Grafana provide local observability.

## Requirements Traceability

| Requirement ID | Architecture Decision                                          | Document                |
| -------------- | -------------------------------------------------------------- | ----------------------- |
| FR-001         | Home route renders the approved public message.                | frontend.md             |
| FR-002         | Frontend calls a Gateway-routed REST endpoint.                 | backend.md, frontend.md |
| FR-003         | Message is static in backend configuration until redeployment. | backend.md              |
| NFR-001        | Public route bypasses authentication across environments.      | backend.md              |

## Component Map

- Infrastructure: `infra.md`
- Backend: `backend.md`
- Frontend: `frontend.md`

## API-First Repository Principle

Every GX REST backend service exposing APIs must use:

- Backend repository name: `gx-api-<name>`.
- Contract repository name: `gx-lib-api-<name>`.
- One versioned OpenAPI specification as the shared source of truth.

`gx-api-account` depends on `gx-lib-api-account`. The Maven build extracts the packaged specification and generates Java interfaces and DTOs. Controllers implement generated interfaces. `gx-bank-ui` generates an HTTP client SDK from the same specification.

## API Contract Artifact

- Contract repository: `gx-lib-api-account`
- Maven coordinates: `com.gx:gx-lib-api-account:1.0.0`
- Published repository: GitHub Packages
- JAR resource: `openapi/gx-api-account.yaml`
- Contract library structure:
  - `pom.xml`
  - `src/main/resources/openapi/gx-api-account.yaml`
  - `src/test/resources/`
  - `README.md`
- Contract version policy: exact version pinning in both backend and frontend; no Maven ranges or `latest`

Backend `gx-api-account` uses the contract artifact to generate Java API interfaces and DTOs. Frontend `gx-bank-ui` uses the same artifact to generate a TypeScript-Axios HTTP client SDK. Both builds must fail if the contract is missing, invalid, or differs from the selected exact version.

## Cross-Layer Integration

The browser loads `/` from `gx-bank-ui`, generates or consumes the account API client SDK, and calls `GET /api/public/dashboard-message` through `gx-gateway`. Gateway routes the public request to `gx-api-account`, whose controllers implement interfaces generated from `gx-lib-api-account`. `gx-infra` coordinates the local Docker Compose stack.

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
