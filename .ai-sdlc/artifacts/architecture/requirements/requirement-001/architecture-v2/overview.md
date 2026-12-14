# Architecture Overview

- Requirement ID: requirement-001
- Architecture Version: architecture-v2
- Status: draft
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

OpenTelemetry integration must not be committed as implemented until included in an approved architecture version. POC evidence and the registry-certificate limitation are recorded in `.ai-sdlc/artifacts/poc/poc-findings.md`.

## API Contract

- Artifact: `com.gx:gx-lib-api-account:1.0.0`
- JAR resource: `openapi/gx-api-account.yaml`
- Publishing: GitHub Packages
- Backend generator: OpenAPI Generator Maven Plugin `7.16.0`
- Frontend generator: OpenAPI Generator CLI `7.14.0`
- Generated SDK: `src/api/generated/`
- Exact contract versions are required.

## Contract Impact

- Canonical contract impact artifact: `contract-impact.yaml`
- Contract change status: none
- No new operations or changed operations are defined.
- No reusable shared component or downstream endpoint reassessment is required.

## Component Map

- Infrastructure: `infra.md`
- Backend: `backend.md`
- Frontend: `frontend.md`
- Contract impact: `contract-impact.yaml`

## Approval

- Status: awaiting-approval
- Approved by:
- Approved at:
