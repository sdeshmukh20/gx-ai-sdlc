---
name: developer-guidelines
description: "Apply promoted GX POC development guidelines. Use for repository naming, shared REST and Gateway principles, build commands, cross-repository troubleshooting, and component guideline selection."
user-invocable: false
disable-model-invocation: false
---

# GX Developer Guidelines

These guidelines are promoted POC findings and approved AI-SDLC development standards.

## Repository Naming

- Backend REST services: `gx-api-<name>`.
- API contract libraries: `gx-lib-api-<name>`.
- Gateway: `gx-gateway`.
- Frontend: `gx-bank-ui` or the future application-specific frontend name.
- Infrastructure: `gx-infra`.
- Every repository name starts with `gx-`.

## Shared Principles

- No server-side HTML or UI rendering in backend services.
- Backend and frontend communicate through REST/JSON and Spring Cloud Gateway.
- Backend services do not access another backend service's database.
- OpenAPI contracts are the shared API source of truth.
- Java 21.0.8 remains the approved project runtime; Java 17 was a verified POC-only override and POC Docker base images must not replace approved runtimes.
- Grafana and Prometheus container configuration is blocked until Docker registry certificate resolution and separate explicit architecture approval.
- Generated files are reproducible build outputs and must not be manually edited.
- Cross-repository troubleshooting uses `request-id` and OpenTelemetry trace/span identifiers.

## Repository Guides

- `gx-api-*`: load `backend-guidelines`.
- `gx-lib-api-*`: load `contract-guidelines`.
- `gx-gateway`: load `gateway-guidelines`.
- `gx-bank-ui`: load `frontend-guidelines`.
- `gx-infra`: load `infrastructure-guidelines`.

Each repository-specific guide owns its logging rules, correlation fields, log levels, privacy rules, and troubleshooting format.

## Build Commands

- Java contract library: `mvn clean install`
- Backend service: `mvn clean test`
- Gateway: `mvn clean test package`
- Frontend: `npm install && npm run build`
- Frontend development: `npm run dev -- --port 5173`
- Infrastructure: `docker compose up --build -d`
