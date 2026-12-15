# Architecture Overview

- Requirement ID: requirement-001
- Architecture Version: architecture-v1
- Status: approved

## Project Summary

Requirement-001 adds a public home-page dashboard message delivered through the GX REST/JSON stack. The exact message is `Hello, this is GX Bank`. The anonymous visitor must receive the message through a backend API and see it on the home route. The data is static and changes only through redeployment.

The full recommended GX stack is in scope: `gx-lib-api-account`, `gx-api-account`, `gx-gateway`, `gx-bank-ui`, and `gx-infra`.

## Architectural Summary

- `gx-lib-api-account` remains the shared OpenAPI contract source and publishes the operation as the `com.gx:gx-lib-api-account` Maven contract artifact.
- `gx-api-account` implements the public operation and returns the static message.
- `gx-gateway` exposes the public dashboard operation to browser traffic and enforces CORS; no browser identity is required.
- `gx-bank-ui` calls the public operation through the Gateway, renders the exact API-returned text on the home page, and provides loading and unavailable-service states.
- `gx-infra` owns the local Compose topology, named volumes, application networking, health startup behavior, and observability containers subject to the approved architecture.

The contract, endpoint, and compatibility data are canonical in `api-contract-impact.yaml`. This document does not repeat operation signatures or affected endpoint lists.

## Requirements Traceability

| Requirement ID | Architecture Decision                                                          | Document                |
| -------------- | ------------------------------------------------------------------------------ | ----------------------- |
| FR-001         | Anonymous public route and exact static message on the home page               | backend.md, frontend.md |
| FR-002         | REST/JSON delivery through OpenAPI contract and Spring Cloud Gateway           | backend.md, frontend.md |
| FR-003         | In-memory/static service response with no runtime update mechanism             | backend.md              |
| NFR-001        | Public Gateway and backend route rules that do not require OIDC authentication | backend.md, infra.md    |

## Component Map

- Infrastructure: `infra.md`
- Backend and contract: `backend.md`
- Frontend: `frontend.md`
- Contract impact: `api-contract-impact.yaml`

## Dependency Compatibility

- Java: `17.0.17` Zulu.
- Spring Boot: `3.5.7`.
- Spring Cloud: `2025.0.1`.
- Maven: `3.8.8`.
- Node.js: `20.11.1`; npm: `10.2.4`.
- React with Vite and TypeScript; Playwright for browser testing.
- OpenAPI Generator Java: `7.16.0`; OpenAPI Generator CLI: `7.14.0`.
- Docker context: `colima`; Docker Engine: `27.4.0`; Docker CLI: `29.1.1`; Docker Compose: `2.39.2`.
- Database: MySQL `8.0.44`; identity: Keycloak `26.0.5`.
- Java base image: `pocimg-base-java:17-jre-curl`.

These values are taken only from the constraint catalog. Contract and implementation dependencies must preserve them and must not substitute package defaults.

## Risks

- Public-route configuration may accidentally inherit protected security rules; route-level security must explicitly exclude authentication.
- Gateway CORS or route predicates may reject browser requests; public `GET` and `OPTIONS` behavior must be validated.
- Contract and generated SDK versions must remain aligned across the contract library, backend, and frontend.
- A static service implementation must not introduce unnecessary persistence or runtime configuration.

## Open Questions

- None. The approved requirement resolves the route, branding text, delivery mechanism, public scope, and update behavior.

## Approval

- Status: approved
- Approved by: owner
- Approved at: "2026-12-15T11:59:36Z"
