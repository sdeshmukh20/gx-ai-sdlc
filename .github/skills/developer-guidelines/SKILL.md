---
name: developer-guidelines
description: "Apply approved GX development guidelines. Use for repository naming, shared REST and Gateway principles, build commands, cross-repository troubleshooting, and component guideline selection."
user-invocable: false
disable-model-invocation: false
---

# GX Developer Guidelines

These guidelines are approved AI-SDLC development standards for GX repositories.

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
- Read `.ai-sdlc/config/constraints.yaml` for approved runtime and Docker values.
- Generated files are reproducible build outputs and must not be manually edited.
- Cross-repository troubleshooting uses `request-id` and OpenTelemetry trace/span identifiers.
- Follow the approved architecture for observability scope.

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
- Frontend local runtime: use the centralized Local Docker Agent; do not start Vite ad hoc
- Infrastructure runtime: use `scripts/local-docker-runtime.mjs` and the approved Compose profile; do not use ad-hoc Compose startup

## Development Workflow Authority

Development ticket selection, specialist label ownership, Epic and Story branching, pull requests, local deployment timing, and approval gates are defined centrally in:

- `.ai-sdlc/config/development.yaml`

This guide owns repository names, shared REST principles, component guideline selection, build commands, and cross-repository troubleshooting. It must not duplicate the central development workflow rules.

## Repository Location and Exclusions

- Resolve repository names and absolute paths from `.ai-sdlc/config/repository-registry.yaml`.
- The application source root is `/Users/sdeshmukh/DEV/HEX-TASK/gx-ai-sdlc-workspace/code_base`.
- `gx-ai-sdlc` is the framework repository and `gx-tick-talk` is workspace tooling; both are excluded from application development.
- Reject repository names in the registry exclusions before branch, ticket, dependency, build, or implementation operations.

## Local Testing Runtime

Follow rule `GX-LRT-001` (location: `.github/copilot-instructions.md#GX-LRT-001`) and the staged lifecycle in `.ai-sdlc/config/development.yaml`. Component guidelines remain responsible for build, test, and verification details.
