# Architecture Overview

- Requirement ID: requirement-001
- Architecture Version: architecture-v2
- Status: approved
- Previous Version: architecture-v1

## Project Summary

Build `gx-bank-ui`, a browser-visible GX Bank home-page dashboard that anonymously displays `Hello, this is GX Bank`.

## Repository Map

- Frontend: `gx-bank-ui`
- Gateway: `gx-gateway`
- Backend API: `gx-api-account`
- API contract library: `gx-lib-api-account`
- Infrastructure: `gx-infra`

## Architectural Summary

- `gx-bank-ui`: React/Vite/TypeScript/Nginx frontend with a generated TypeScript-Axios SDK.
- `gx-gateway`: Spring Cloud Gateway is the only browser-facing backend entry point.
- `gx-api-account`: REST/JSON service implements generated OpenAPI interfaces and DTOs.
- `gx-lib-api-account`: Maven JAR packages and publishes `openapi/gx-api-account.yaml`.
- Public routes require no OIDC login or bearer token.
- Docker Compose provides local deployment.

## Observability Decision

For architecture-v2, Micrometer, Grafana, Prometheus, Tempo, and OTLP collector implementation are excluded.

OpenTelemetry integration must not be committed as implemented until included in an approved architecture version. The registry-certificate limitation remains excluded until explicitly resolved.

## API Contract

- Artifact: `com.gx:gx-lib-api-account:1.0.0`
- JAR resource: `openapi/gx-api-account.yaml`
- Publishing: GitHub Packages
- Generator versions: read `.ai-sdlc/config/constraints.yaml`.
- Generated SDK: `src/api/generated/`
- Exact contract versions are required.

## Component Map

- Infrastructure: `infra.md`
- Backend: `backend.md`
- Frontend: `frontend.md`

## Approval

- Status: approved
- Approved by: owner
- Approved at: "2026-12-14T10:51:19Z"
