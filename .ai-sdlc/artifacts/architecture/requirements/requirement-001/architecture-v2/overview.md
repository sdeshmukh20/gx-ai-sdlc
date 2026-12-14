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
- No MySQL or database service is included.
- Micrometer and Grafana support are excluded until Docker registry certificate resolution.

## POC Findings Incorporated

- Spring Boot `3.5.7` is verified and pinned for architecture-v2.
- Java 21.0.8 remains the approved project runtime.
- Java 17 POC usage is temporary and must not replace Java 21 in implementation or Docker.
- Java OpenAPI Generator `7.16.0` is verified.
- Frontend OpenAPI Generator CLI `7.14.0` is verified.
- Spring Cloud Gateway owns CORS; backend controllers do not configure CORS.
- Gateway successfully routes `/api/public/dashboard-message`.
- Backend and frontend POC integration verified the exact public message.
- Docker and local container deployment verified with the POC-only Java 17 base image.

## Observability Decision

Micrometer and Grafana POC work is halted because Docker registry certificate verification prevents container startup for observability images.

For architecture-v2:

- Micrometer metrics support is excluded.
- Grafana support is excluded.
- Prometheus and Tempo support remain excluded until certificate resolution and explicit approval.
- OpenTelemetry integration must not be committed as implemented until verified with approved containers.
- POC `/actuator/prometheus` observations are not a final architecture decision.

## API Contract

- Artifact: `com.gx:gx-lib-api-account:1.0.0`
- JAR resource: `openapi/gx-api-account.yaml`
- Publishing: GitHub Packages
- Backend generator: OpenAPI Generator Maven Plugin `7.16.0`
- Frontend generator: OpenAPI Generator CLI `7.14.0`
- Generated SDK: `src/api/generated/`
- Exact contract versions are required.

## Component Map

- Infrastructure: `infra.md`
- Backend: `backend.md`
- Frontend: `frontend.md`

## Approval

- Status: awaiting-approval
- Approved by:
- Approved at:
