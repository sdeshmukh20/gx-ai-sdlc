# Backend Architecture

- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Status: approved
- Approved By: owner
- Approved At: "2026-12-20T09:13:42Z"

## Scope

Add role-aware account creation and account view, plus add/view internal beneficiary operations. Preserve the `gx-api-account` backend boundary and isolate banking persistence from Keycloak MySQL.

## Services

- `gx-api-account`: authoritative banking REST service for account creation, customer account visibility, beneficiary add/view, role/ownership enforcement, Liquibase migrations, bootstrap reconciliation, and banking audit records.
- `gx-lib-api-account`: shared OpenAPI contract owner and generated Java API/DTO source for backend and SDK consumers.
- `gx-gateway`: protected route entry point, CORS ownership, bearer-token forwarding, and request-ID propagation.
- `gx-identity-server`: OIDC issuer only; it does not implement banking business APIs or the beneficiary database.

## REST API Boundaries

- Account and beneficiary operations are REST/JSON operations in the approved account contract library.
- Operation signatures and reusable OpenAPI components are canonical in `api-contract-impact.yaml`; this document does not duplicate the endpoint list.
- Controllers implement generated contract interfaces and contain no business decisions.
- Services implement role checks, ownership checks, account lifecycle rules, beneficiary rules, migration/bootstrap reconciliation, and audit creation.
- Repositories access only the `gx-api-account` service-owned banking database.
- No backend accesses the Keycloak identity database or another backend database.

## Authentication and Authorization

- Browser traffic uses OIDC Authorization Code Flow with PKCE and bearer tokens for protected banking APIs.
- Gateway and `gx-api-account` validate issuer, audience/client context, signature, expiry, and not-before claims.
- A principal carries exactly one authoritative role: `ADMIN` or `CUSTOMER`; simultaneous conflicting role state is prohibited.
- `ADMIN` may create accounts for eligible registered customers. It may not create or consume customer beneficiary data unless separately authorized by its role.
- `CUSTOMER` may view only accounts assigned to the authenticated subject and may add/view only beneficiaries owned by that subject.
- An ADMIN is not automatically a customer account owner.
- Customer lock blocks login and all customer APIs.
- Account freeze blocks all account activity, including customer reads and account operations.
- Missing, expired, malformed, wrong-role, wrong-owner, or revoked access returns sanitized 401/403 responses.

## Account Rules

- Both registration-time account creation and later account creation for an existing registered CUSTOMER are in scope for ADMIN-controlled flows.
- Account number is exactly 12 numeric digits and unique.
- A newly created account starts with currency `INR`, opening balance `10000`, and status `ACTIVE`.
- Alternate currency values are rejected.
- Account assignment is unique and immutable; reassignment and unassignment are out of scope.
- One customer may own multiple accounts.
- Account freeze is preserved from requirement-003 and prevents reads and operations for that account.

## Beneficiary Rules

- Beneficiary records contain beneficiary name, account holder name, account number, IFSC, and nickname.
- Beneficiaries are internal GX Bank beneficiaries only.
- Add and view are the only supported lifecycle operations.
- Edit, delete, external bank beneficiary, transfer, and payment operations are excluded.
- Beneficiary account-number and IFSC validation must be domain-defined in implementation scope without inventing external-system authority.
- Customer ownership is derived from the authenticated principal and never accepted as an unrestricted request field.

## Centralized API Error Handling

- Reusable OpenAPI schema `ErrorResponse` fields are exactly `code`, `message`, optional `field`, and `requestId`.
- Business codes use the stable pattern `ER_###` and map through `BusinessException(ErrorCode)`.
- A global `@RestControllerAdvice` and one HTTP/status mapping path handle generated controllers and handwritten domain failures consistently.
- 400/422 represents validation and rejected input, 401 authentication, 403 authorization/ownership, 404 missing resources, 409 conflicts, and 500 generic internal failure.
- 500 responses are sanitized and never include exception text, SQL, stack traces, bearer tokens, secrets, or personal account/beneficiary data.
- A 500 response uses a generic message plus `requestId`; detailed support context exists only in support-safe server logs.
- The initial business error catalog is source-controlled JSON or file data. No database error catalog is in scope unless separately approved.

## Correlation and Support-Safe Logging

- Every response, including generated and fallback errors, includes `X-Request-ID`.
- If absent from the inbound request, the backend generates a UUID request ID and MDC `request-id` value.
- Structured logs include `request-id`, authenticated subject as `user-id` or `anonymous`, `trace-id`, `span-id`, service, method, path, status, duration, stable error code, and exception class only for non-sensitive diagnostics.
- Never log bearer tokens, passwords, authorization headers, secrets, full bodies, or personal account/beneficiary data.
- Avoid customer identifiers in success messages unless required for support-safe diagnostics; use stable opaque subject keys and request IDs.

## Database Ownership and Liquibase

- `gx-api-account` owns a single MySQL `8.0.44` banking database named schema `gx_banking`.
- The proposed backing Compose service name is implementation/detail as `gx-mysql-banking` or `gx-banking-db`; no host port is published.
- The separate Keycloak MySQL database remains identity-owned and inaccessible to banking SQL/repositories.
- Liquibase startup changelogs cover:
  - accounts
  - beneficiaries
  - audit records
  - bootstrap seed data
- Hibernate is configured with `ddl-auto=validate`; Liquibase is the only approved schema evolution mechanism.
- Liquibase runs at application startup and any migration failure blocks startup/readiness; partial readiness is prohibited.

## Bootstrap Seed Reconciliation

- Read a bootstrap YAML file at application startup and create missing data only.
- Seed activation is limited to an approved demo/local profile; production-style or unspecified profile activation is prohibited.
- Seed one ADMIN identity/user, three CUSTOMER identities/users/accounts, and sample internal beneficiary records.
- Customer identities are identified by stable Keycloak subject ID or by a stable customer key reconciled to Identity at startup. Mutable username or display name is never used as the ownership key.
- Seeded accounts use exactly 12 numeric digits, are uniquely assigned to the reconciled customer, use `INR`, opening balance `10000`, and status `ACTIVE`.
- Bootstrap reconciliation must be idempotent/create-if-absent and must not overwrite an existing account or beneficiary record.
- Bootstrap or Identity reconciliation failure blocks seed completion and must be reported without exposing credentials or personal data.

## Audit

- Administrative account creation and role-sensitive administrative actions preserve actor, target, action, reason, and timestamp.
- Beneficiary add operations preserve request correlation and sufficient sanitized audit information.
- Beneficiary view operations remain owner-bound and may record a safe operational event without logging personal row data.
- Audit storage belongs to the banking schema and is not a database error catalog.

## Testing Strategy

- Test exact mutually exclusive role behavior and denial for ADMIN/CUSTOMER mismatch.
- Test ADMIN account creation for registration and existing registered CUSTOMER cases.
- Test customer account list isolation and direct identifier manipulation denial.
- Test exactly 12 numeric digits, uniqueness, INR, initial 10000 balance, and `ACTIVE` status.
- Test frozen-account reads and operations and locked-customer API denial.
- Test beneficiary add/view fields, internal scope, owner isolation, and denied edit/delete behavior.
- Contract-test every operation and `ErrorResponse` mapping.
- Test all 400/422/401/403/404/409/500 mappings, sanitized 500 payload, and `X-Request-ID` propagation.
- Test Liquibase success, migration failure startup blocking, Hibernate validate behavior, and create-if-absent bootstrap reconciliation.

## Dependency Compatibility

- Java `17.0.17`; Zulu distribution.
- Spring Boot `3.5.7`; Spring Cloud `2025.0.1`; Maven `3.8.8`.
- Spring Web: dependency name, no exact version duplicated outside the catalog-controlled Spring Boot dependency management.
- Spring Data JPA: dependency name, no exact version duplicated outside the catalog-controlled Spring Boot dependency management.
- Validation: dependency name, no exact version duplicated outside the catalog-controlled Spring Boot dependency management.
- Spring Security: dependency name, no exact version duplicated outside the catalog-controlled Spring Boot dependency management.
- OAuth2 Resource Server: dependency name, no exact version duplicated outside the catalog-controlled Spring Boot dependency management.
- Actuator: dependency name, no exact version duplicated outside the catalog-controlled Spring Boot dependency management.
- MySQL Connector/J: dependency name, exact artifact version if implementation-specific is owned by Spring Boot/MySQL compatibility decisions and remains unadded until dependency approval.
- Liquibase Core: dependency name, exact artifact version is not cataloged and remains implementation/dependency-ticket scope.
- OpenTelemetry/Micrometer dependencies where already approved; exact package versions are not cataloged and must remain dependency-ticket scope.
- OpenAPI Generator Java `7.16.0` and generated contract dependencies remain contract-ticket scope; no architecture dependency version is invented.

## Risks

- A role claim or subject mismatch can grant or deny access incorrectly; issuer and subject validation must be explicit.
- Account-number generation must be collision-safe and transactionally unique.
- Principal-derived ownership must not be replaceable by request body customer IDs.
- Internal beneficiary validation needs a defined implementation source; architecture intentionally does not invent transfer capability or external beneficiary integration.
- Centralized error-catalog file drift can produce unstable business codes unless the contract and implementation share one governed source.
