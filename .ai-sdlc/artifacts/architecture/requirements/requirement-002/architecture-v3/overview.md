# Architecture Overview

- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Status: approved
- Reopened from: architecture-v2
- Reopening change: direct host access to MySQL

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
- Architecture-v3 explicitly allows direct MySQL access from the host. The recommended mapping is host port `3307` to container port `3306` (`3307:3306`) because host port `3306` is commonly occupied on macOS.

## Requirements Traceability

| Requirement ID | Architecture Decision                                                                                                                                  | Document                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| FR-001, FR-003 | Keycloak custom registration page owns username, email, password, and confirmation fields and visible validation.                                      | `infra.md`, `frontend.md`               |
| FR-002         | Duplicate email is rejected in Keycloak with a sanitized conflict result.                                                                              | `infra.md`, `frontend.md`               |
| FR-004, FR-005 | Browser uses OIDC Authorization Code Flow with PKCE through realm `gxbank` and public client `gxweb`; registration continues to login.                 | `frontend.md`, `backend.md`             |
| FR-006         | Frontend starts Keycloak logout and protected access ends after browser/identity session invalidation.                                                 | `frontend.md`, `backend.md`             |
| FR-007         | Gateway routes protected traffic and backend services validate issuer/audience/signature/expiry for bearer tokens.                                     | `backend.md`                            |
| FR-008, FR-009 | Realm/client JSON is source-controlled and reconciled through controlled Keycloak startup import.                                                      | `infra.md`                              |
| FR-010, FR-011 | Identity theme and React dashboard use Tailwind `3.4.17` and duplicated synchronized design tokens.                                                    | `frontend.md`, `infra.md`               |
| NFR-001        | Exact approved runtime constraints are used; no substituted versions are introduced.                                                                   | All component documents                 |
| NFR-002        | Credentials and secrets are supplied outside Git by approved environment/secret references.                                                            | `infra.md`, `backend.md`                |
| NFR-005        | MySQL belongs only to Keycloak and is isolated from application databases; host access is explicit and restricted to the approved local MySQL binding. | `infra.md`                              |
| NFR-006        | Browser, Gateway, and backend preserve request and trace correlation.                                                                                  | `frontend.md`, `backend.md`, `infra.md` |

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

- Architecture-v3 explicitly adds host exposure for MySQL; host firewall, credential exposure, and port binding must be reviewed before activation.
- Host port `3307` may itself be occupied; the activated Compose environment must verify availability before deployment.
- Browser-visible Keycloak host/issuer configuration remains an approval item; architecture-v3 recommends host port `8180` and browser issuer `http://localhost:8180/realms/gxbank`.
- Reconciliation semantics must avoid duplicate user data or partial startup state across restarts.
- Browser CORS and PKCE redirect origins must match the deployed frontend and Gateway origins exactly.
- Logout behavior can differ between browser session and refresh-token state unless explicitly tested end-to-end.
- Exact protected route signatures remain out of scope because the approved requirement does not name them.

## Open Questions

- Q-002-003: Exact Keycloak host port and browser-visible issuer URL require architecture-v3 approval. Recommended local value: publish host port `8180` and use `http://localhost:8180/realms/gxbank`.
- Q-002-004: Resolved for architecture-v3 by owner request: publish MySQL host port `3307` mapped to container port `3306` (`3307:3306`) with both host and Compose-network exposure. This recommendation awaits architecture-v3 approval and runtime-profile activation; `3306` is not published directly on the host.
- Q-002-006: Which existing or future protected route signatures are required for requirement-002 remains an implementation scope question; no contract operation is invented by this architecture.

## Approval

- Status: approved
- Architecture superseded on approval: architecture-v2 must remain unchanged and immutable.
- Approved by: owner
- Approved at: "2026-12-18T18:41:57Z"
