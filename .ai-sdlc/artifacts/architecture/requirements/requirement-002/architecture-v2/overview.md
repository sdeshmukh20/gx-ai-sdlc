# Architecture Overview

- Requirement ID: requirement-002
- Architecture Version: architecture-v2
- Status: draft

## Project Summary

Requirement-002 introduces GX identity through the dedicated `gx-identity-server` repository, the exact constrained Keycloak `26.0.5` and MySQL `8.0.44`, a Tailwind `3.4.17` theme, source-controlled realm/client JSON, and browser OIDC Authorization Code Flow with PKCE. The existing GX dashboard remains in `gx-bank-ui`, while `gx-gateway` and `gx-api-*` services validate authenticated bearer tokens.

Owner-resolved identity values are:

- Realm: `gxbank`
- Public browser client: `gxweb`
- Successful registration continuation: login page
- Vite origin preference: `http://localhost:5173`

## Architectural Summary

- `gx-identity-server` owns the custom Keycloak image, custom registration/login theme, and source-controlled `gxbank` realm/client assets.
- `gx-infra` owns Docker Compose topology, isolated networks, MySQL persistence, health startup, and host publication policy.
- `gx-bank-ui` initiates browser PKCE login using the `gxweb` public client, consumes authenticated state, and initiates logout at the Vite origin preference.
- `gx-gateway` owns CORS and protected-route bearer validation; `gx-api-*` services validate OIDC tokens for protected operations.
- Keycloak/MySQL is a dedicated identity boundary; no business backend accesses the Keycloak database directly.
- Registration success returns the visitor to the Keycloak login page rather than creating an immediately authenticated registration session.

## Requirements Traceability

| Requirement ID | Architecture Decision                                                                                                                  | Document                                |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| FR-001, FR-003 | Keycloak custom registration page owns username, email, password, and confirmation fields and visible validation.                      | `infra.md`, `frontend.md`               |
| FR-002         | Duplicate email is rejected in Keycloak with a sanitized conflict result.                                                              | `infra.md`, `frontend.md`               |
| FR-004, FR-005 | Browser uses OIDC Authorization Code Flow with PKCE through realm `gxbank` and public client `gxweb`; registration continues to login. | `frontend.md`, `backend.md`             |
| FR-006         | Frontend starts Keycloak logout and protected access ends after browser/identity session invalidation.                                 | `frontend.md`, `backend.md`             |
| FR-007         | Gateway routes protected traffic and backend services validate issuer/audience/signature/expiry for bearer tokens.                     | `backend.md`                            |
| FR-008, FR-009 | Realm/client JSON is source-controlled and reconciled through controlled Keycloak startup import.                                      | `infra.md`                              |
| FR-010, FR-011 | Identity theme and React dashboard use Tailwind `3.4.17` and duplicated synchronized design tokens.                                    | `frontend.md`, `infra.md`               |
| NFR-001        | Exact approved runtime constraints are used; no substituted versions are introduced.                                                   | All component documents                 |
| NFR-002        | Credentials and secrets are supplied outside Git by approved environment/secret references.                                            | `infra.md`, `backend.md`                |
| NFR-005        | MySQL belongs only to Keycloak and is isolated from application databases.                                                             | `infra.md`                              |
| NFR-006        | Browser, Gateway, and backend preserve request and trace correlation.                                                                  | `frontend.md`, `backend.md`, `infra.md` |

## Component Map

- Identity: `gx-identity-server`, governed by `infra.md`
- Infrastructure: `gx-infra`, governed by `infra.md`
- Frontend: `gx-bank-ui`, governed by `frontend.md`
- Gateway: `gx-gateway`, governed by `backend.md`
- Backend: `gx-api-*`, governed by `backend.md`
- Contract impact: `api-contract-impact.yaml`

## Dependency Compatibility

- Java `17.0.17`, Zulu distribution; Spring Boot `3.5.7`; Spring Cloud `2025.0.1`; Maven `3.8.8`.
- Keycloak `26.0.5`; MySQL `8.0.44`.
- React, Vite, TypeScript, Node.js `20.11.1`, npm `10.2.4`, Playwright, Tailwind `3.4.17`.
- Docker context `colima`; Docker Engine `27.4.0`; Docker CLI `29.1.1`; Docker Compose `2.39.2`.
- Spring Cloud Gateway is enabled and OIDC bearer authentication is required for protected routes.

## Risks

- Browser-visible Keycloak host/issuer configuration and exact MySQL host publication policy remain owner decisions; architecture recommendations below are not cataloged approved defaults.
- Reconciliation semantics must avoid duplicate user data or partial startup state across restarts.
- Browser CORS and PKCE redirect origins must match the deployed frontend and Gateway origins exactly.
- Logout behavior can differ between browser session and refresh-token state unless explicitly tested end-to-end.
- Exact protected route signatures remain out of scope because the approved requirement does not name them.

## Open Questions

- Q-002-003: Exact Keycloak host port and browser-visible issuer URL require approval. Recommended local value: publish host port `8180` and use `http://localhost:8180/realms/gxbank` if that recommendation is approved; no value is currently approved by the constraint catalog.
- Q-002-004: Exact MySQL host publication policy requires approval. Recommended policy: keep MySQL internal and do not publish a host port; if host debugging is approved, it must be an explicit owner-approved binding and must not change the cataloged MySQL version or credentials policy.
- Q-002-006: Which existing or future protected route signatures are required for requirement-002 remains an implementation scope question; no contract operation is invented by this architecture.

## Approval

- Status: awaiting_approval
- Approved by:
- Approved at:
