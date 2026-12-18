# Architecture Overview

- Requirement ID: requirement-002
- Architecture Version: architecture-v1
- Status: draft

## Project Summary

Requirement-002 introduces GX identity through a dedicated `gx-identity-server` repository, Keycloak `26.0.5`, MySQL `8.0.44`, a custom Tailwind `3.4.17` theme, source-controlled realm/client JSON, and browser OIDC Authorization Code Flow with PKCE. The existing GX dashboard remains in `gx-bank-ui`, while `gx-gateway` and `gx-api-*` services validate authenticated bearer tokens.

## Architectural Summary

- `gx-identity-server` owns the custom Keycloak image, custom registration/login theme, realm/client import assets, and Keycloak/MySQL startup behavior.
- `gx-infra` owns Docker Compose topology, network placement, MySQL persistence, health startup ordering, and public host bindings.
- `gx-bank-ui` initiates browser PKCE login, consumes authentication state, initiates logout, and calls protected resources through `gx-gateway`.
- `gx-gateway` is the browser-facing entry point and owns CORS plus bearer-token routing validation.
- `gx-api-*` services remain REST/JSON services and protect routes with OIDC bearer validation.
- Keycloak/MySQL is a dedicated identity data boundary; no business backend accesses the Keycloak database directly.

## Requirements Traceability

| Requirement ID | Architecture Decision                                                                                              | Document                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| FR-001, FR-003 | Keycloak custom registration page owns username, email, password, and confirmation fields and visible validation.  | `infra.md`, `frontend.md`               |
| FR-002         | Duplicate email is rejected in Keycloak with a sanitized conflict response.                                        | `infra.md`, `frontend.md`               |
| FR-004, FR-005 | Browser uses OIDC Authorization Code Flow with PKCE and proceeds to login or authenticated dashboard state.        | `frontend.md`, `backend.md`             |
| FR-006         | Frontend starts Keycloak logout and protected access ends after token/session invalidation.                        | `frontend.md`, `backend.md`             |
| FR-007         | Gateway routes protected traffic and backend services validate issuer/audience/signature/expiry for bearer tokens. | `backend.md`                            |
| FR-008, FR-009 | Realm/client JSON is source-controlled and reconciled through controlled Keycloak startup import.                  | `infra.md`                              |
| FR-010, FR-011 | Identity theme and React dashboard use Tailwind `3.4.17` and duplicated synchronized design tokens.                | `frontend.md`, `infra.md`               |
| NFR-001        | Exact approved runtime constraints are used; no substituted versions are introduced.                               | All component documents                 |
| NFR-002        | Credentials and secrets are supplied outside Git by approved environment/secret references.                        | `infra.md`, `backend.md`                |
| NFR-005        | MySQL belongs only to Keycloak and is isolated in the Compose network.                                             | `infra.md`                              |
| NFR-006        | Browser, Gateway, and backend preserve request and trace correlation.                                              | `frontend.md`, `backend.md`, `infra.md` |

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

- The realm name, browser public client ID, redirect/logout URIs, Keycloak host port, and MySQL host publication are not approved by the constraints catalog or requirement draft. These remain blocking architecture clarifications.
- Reconciliation semantics must avoid duplicate user data or partial startup state across restarts.
- Browser CORS and PKCE redirect origins must match the deployed frontend and Gateway origins exactly.
- Logout behavior can differ between browser session and refresh-token state unless explicitly tested end-to-end.

## Open Questions

- Q-002-001: What exact GX realm name should be imported?
- Q-002-002: What exact public browser client ID and redirect/logout URIs should be used?
- Q-002-003: What exact Keycloak host port should be published and what browser issuer base URL should Compose expose?
- Q-002-004: What exact MySQL host port/publishing policy and internal service port should be used?
- Q-002-005: What exact post-registration continuation URI and success behavior should be configured?

## Approval

- Status: blocked_pending_clarifications
- Approved by:
- Approved at:
