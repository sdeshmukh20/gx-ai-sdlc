# Architecture Overview

- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Status: approved
- Approved Requirement: requirement-004-draft.md
- Approved By: owner
- Approved At: "2026-12-20T09:13:42Z"
- Activated At: "2026-12-20T09:13:42Z"
- Architecture-current.md: updated on activation

## Project Summary

Architecture-v1 defines the GX Bank account and beneficiary MVP as a real role-aware browser experience. It extends the approved identity and banking baseline with mutually exclusive `ADMIN` and `CUSTOMER` roles, administrator-created customer accounts, customer account view, and add/view internal GX Bank beneficiaries.

The reviewed visual direction is applied consistently across the Dashboard, Accounts, and Beneficiaries screens. CUSTOMER navigation exposes account and beneficiary capabilities only. ADMIN navigation exposes an Admin dashboard and account creation for registered customers; it does not expose customer account-owner views or beneficiary management.

The architecture is additive to approved requirements 002 and 003. It does not supersede the approved identity realm `gxbank`, public client `gxweb`, Gateway, service-owned database, or account freeze and customer lock decisions.

## Architectural Summary

- `gx-api-account` owns account and beneficiary business APIs and persistence; no other business service accesses its database.
- The banking database schema is exactly `gx_banking`; it is separate from the Keycloak MySQL database.
- `gx-lib-api-account` is the shared OpenAPI contract owner for account and beneficiary operations.
- `gx-gateway` is the browser entry point, owns CORS, forwards authenticated REST requests, and propagates `X-Request-ID` on every response.
- `gx-bank-ui` provides role-aware Dashboard, Accounts, and Beneficiaries screens and communicates only through `gx-gateway`.
- `gx-identity-server` remains the OIDC authority and supplies mutually exclusive role claims; it does not implement banking business APIs.
- `gx-infra` preserves the approved Compose topology and publishes no new backend or database host ports.
- New accounts use exactly 12 numeric digits, currency `INR`, opening balance `10000`, and status `ACTIVE`.
- Beneficiaries are internal GX Bank beneficiary records only and support add/view only.
- Account and beneficiary APIs use a centralized reusable `ErrorResponse` contract and stable `ER_###` business codes.

## Requirements Traceability

| Requirement                | Architecture Decision                                                                                                                 | Component Evidence                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| FR-001/C-004-011           | ADMIN and CUSTOMER are mutually exclusive authorization roles; an ADMIN identity is not a customer account owner.                     | `backend.md`, `frontend.md`                             |
| FR-002/C-004-001           | An authenticated ADMIN may create and assign an account for a registered or existing registered CUSTOMER.                             | `backend.md`, `api-contract-impact.yaml`                |
| FR-003                     | CUSTOMER account reads are principal-bound and exclude accounts owned by another customer.                                            | `backend.md`, `frontend.md`                             |
| FR-004/C-004-008           | Authenticated CUSTOMER may add internal beneficiaries with beneficiary name, account holder name, account number, IFSC, and nickname. | `backend.md`, `frontend.md`, `api-contract-impact.yaml` |
| FR-005                     | CUSTOMER beneficiary reads are owner-bound and return only the authenticated customer's records.                                      | `backend.md`, `frontend.md`                             |
| FR-006/C-004-005/C-004-012 | Account and beneficiary scope is INR only; new accounts start active with INR 10000.                                                  | `backend.md`, `infra.md`                                |
| C-004-003                  | Account numbers are exactly 12 numeric digits and unique.                                                                             | `backend.md`, `api-contract-impact.yaml`                |
| C-004-009/C-004-010        | Internal beneficiaries only; no external beneficiary, edit, delete, transfer, or payment behavior.                                    | `overview.md`, `backend.md`, `frontend.md`              |
| NFR-001/NFR-002            | Gateway/backend authentication and service authorization enforce role and object ownership.                                           | `backend.md`                                            |
| NFR-003                    | Invalid, duplicate, unauthorized, and forbidden operations use sanitized stable errors and no data leakage.                           | `backend.md`, `frontend.md`, `api-contract-impact.yaml` |

## Component Map

- Contract: `gx-lib-api-account`
- Business backend: `gx-api-account`
- Browser frontend: `gx-bank-ui`
- Browser/Gateway routing: `gx-gateway`
- Identity: `gx-identity-server`
- Banking persistence: separate service-owned MySQL database, proposed Compose service name `gx-mysql-banking` or `gx-banking-db`
- Local topology: `gx-infra`
- Contract impact: `api-contract-impact.yaml`

## Ownership and Security Boundaries

- Identity owns authentication and role representation.
- Banking business logic owns account assignment, account state, beneficiary ownership, migrations, bootstrap reconciliation, and banking audit records.
- A CUSTOMER owns only accounts and beneficiaries assigned to the authenticated subject.
- An ADMIN may create accounts for eligible CUSTOMER identities but must not automatically become a customer account owner.
- Account freeze and customer lock decisions from requirement-003 remain authoritative: frozen accounts block account activity, and locked customers cannot use customer APIs or login.
- Gateway and backend must reject anonymous, wrong-role, or cross-owner requests with sanitized 401 or 403 responses.
- Every success or error response includes `X-Request-ID`. Support-safe logs include request, subject, trace, span, service, method, path, status, duration, and stable error code while excluding secrets and personal data.

## Centralized Error Contract

- OpenAPI reusable component `ErrorResponse` fields are exactly `code`, `message`, `field` optional, and `requestId`.
- Stable business codes match `ER_###`.
- 400/422 represents validation failures, 401 authentication failures, 403 authorization or ownership failures, 404 missing resources, 409 conflicts, and 500 generic failures.
- The 500 response is sanitized; it never exposes exception messages, SQL, stack traces, internal identifiers, or unrelated resource data.
- `gx-api-account` uses `BusinessException(ErrorCode)` and `@RestControllerAdvice` for one global HTTP/error mapping path.
- The initial error catalog source is JSON or other non-database files. A database error catalog is not approved.

## Database and Bootstrap Boundary

- Liquibase startup changelogs cover accounts, beneficiaries, audit, and bootstrap seed data.
- Hibernate `ddl-auto=validate`; Liquibase owns schema evolution and must complete before application readiness.
- Liquibase migration failure blocks `gx-api-account` startup.
- A bootstrap YAML file is read at application startup and is create-if-absent; it reconciles seed state without overwriting existing records.
- The approved demo/local profile alone activates the seed bootstrap. It identifies customers by stable Keycloak subject ID or a stable customer key reconciled to Identity, never mutable username or display name.
- Seed scope: one ADMIN, three CUSTOMER identities/users, their accounts, and sample internal beneficiaries. Accounts use exactly 12 numeric digits, INR, opening balance 10000, and `ACTIVE` status.

## Dependency Compatibility

- Java `17.0.17`, Zulu; Spring Boot `3.5.7`; Spring Cloud `2025.0.1`; Maven `3.8.8`.
- OpenAPI Generator Java `7.16.0` and contract library Maven usage remain contract-ticket scope.
- MySQL `8.0.44`; Keycloak `26.0.5`; OIDC Authorization Code Flow with PKCE.
- React, Vite, TypeScript, Node.js `20.11.1`, npm `10.2.4`, Playwright, Tailwind `3.4.17`.
- Docker context `colima`, Docker Engine `27.4.0`, Docker CLI `29.1.1`, Docker Compose `2.39.2`.

## Risks

- Role claim drift between Keycloak realm configuration and backend authorization can create inconsistent access decisions.
- A sequential 12-digit account-number generator can create collisions or expose guessing patterns unless uniqueness and generation policy are transactionally enforced.
- Beneficiary account-number validation must distinguish format validation from proving that the account belongs to an internal GX customer.
- Direct identifier manipulation must never bypass customer ownership checks.
- Liquibase startup migration or bootstrap reconciliation failure must block readiness rather than silently degrade account and beneficiary behavior.
- Mutable usernames or display names must never become banking ownership keys.
- Existing requirement-002 active architecture remains unchanged; requirement-004 architecture should not activate new runtime ports or deployment behavior.

## Open Questions

- None. Requirement-004 has resolved all requirement clarifications, including role exclusivity, account timing and format, beneficiary fields and scope, currency, seed policy, and initial account values.

## Approval

- Status: approved
- Approved architecture activation: authorized by owner
- Approved By: owner
- Approved At: "2026-12-20T09:13:42Z"
- Activated At: "2026-12-20T09:13:42Z"
- Architecture-current.md: active
