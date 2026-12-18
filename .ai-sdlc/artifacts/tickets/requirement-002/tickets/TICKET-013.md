# TICKET-013: Implement Backend OIDC Bearer Validation

- Ticket ID: TICKET-013
- Title: Implement Backend OIDC Bearer Validation
- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Hierarchy Level: STORY
- Labels: BE, VALIDATION
- Primary Label: BE
- Parent Ticket: TICKET-008
- Epic: TICKET-008
- Repository/Target: gx-api-account
- Status: APPROVED
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-19T00:00:00Z
  - is_label: false

## Requirement Traceability

- Requirement IDs: requirement-002
- Architecture decisions: architecture-v3 overview and backend sections
- Contract impact artifact: architecture-v3/api-contract-impact.yaml
- Contract artifact and version: com.gx:gx-lib-api-account:not_changed

## Description

Implement OIDC bearer-token validation in `gx-api-account` for protected GX routes, while keeping public routes explicitly public and preserving existing OpenAPI operations and generated contract compatibility.

## Scope

### In Scope

- Spring OIDC bearer authentication and authorization configuration for protected account routes only.
- Issuer, audience/client context, JWK/signature, expiry, and not-before validation for the approved `gxbank` realm and `gxweb` public-client context.
- Sanitized `401`/`403` error behavior without stack traces or secret exposure.
- `request-id`, trace, span, service, method, path, status, and duration correlation through MDC and success/error responses.
- JUnit 5 and Spring integration coverage for public/protected behavior and invalid token classes.

### Out of Scope

- Identity image, realm, theme, or MySQL implementation owned by TICKET-010.
- Gateway CORS and protected-route policy owned by TICKET-012.
- Infrastructure Compose topology owned by TICKET-009.
- Frontend PKCE behavior owned by TICKET-011.
- New or changed GX OpenAPI operations or reusable components.
- Runtime activation or Docker startup in this Ticket.

## API and Contract Details

- Operation ID: not-applicable
- Method: not-applicable
- Path: not-applicable
- Shared component impact: none
- Request/response summary: no GX REST contract change; backend security policy only
- Contract authority: architecture-v3/api-contract-impact.yaml and unchanged `gx-lib-api-account` contract

## Implementation Tasks

- [ ] Configure Spring OIDC bearer validation for the approved issuer/JWK values and exact token claims.
- [ ] Mark public account routes explicitly public and prevent protected security rules from becoming the default for public routes.
- [ ] Implement sanitized missing, malformed, expired, invalid-signature, wrong-issuer/audience, and revoked-token failures.
- [ ] Generate a UUID `request-id` when absent and return/forward `X-Request-ID` on success and errors.
- [ ] Add request MDC and structured logs without tokens, authorization headers, cookies, secrets, or personal data.
- [ ] Add unit, controller, and Spring integration tests for existing contract operations and public/protected route behavior.

## Prerequisites

- TICKET-013 is explicitly approved before implementation.
- TICKET-010 is DEPLOYED and provides realm `gxbank`, public client `gxweb`, issuer, and JWK availability.
- TICKET-009 is DEPLOYED as the identity infrastructure prerequisite.
- Exact constraint values remain Java `17.0.17`, Zulu, Spring Boot `3.5.7`, Spring Cloud `2025.0.1`, Maven `3.8.8`, and OpenAPI Generator Java `7.16.0` where used.
- `gx-api-account` is on the approved source branch and clean before development work begins.

## Configuration or Test Data

- Target file/service: `gx-api-account` security/configuration classes, exception handling, filters/logging, and tests.
- Environment variables: approved issuer/JWK, realm, public-client audience context, and non-secret OIDC values supplied outside source control where environment-specific.
- Authentication/context setup: realm `gxbank`, public client `gxweb`, synthetic identities and tokens, no browser secret.
- Seed data: synthetic identities/tokens only; no real personal data.
- Cleanup/reset procedure: discard test security contexts/tokens; no destructive identity or infrastructure reset.
- Secret and personal-data rules: never commit or log tokens, private keys, credentials, authorization headers, cookies, or personal data.

### Configuration Contract

- Consumer service: `gx-api-account`
- Property name: approved issuer/JWK and public-client audience context
- Required: yes for protected-route activation
- Type: URL or public-client string
- Classification: non-secret
- Approved source: architecture-v3 and owner-approved local runtime profile activation
- Secret reference: not-applicable
- Validation rule: issuer `http://localhost:8180/realms/gxbank`, public client context `gxweb`, public routes remain public
- Default: approved only by architecture-v3; no silent issuer or audience substitution
- Application activation ticket: separate deployment lifecycle after implementation

### Infrastructure Prerequisite Scope

- INFRA Ticket ID: TICKET-009
- Required INFRA lifecycle state: DEPLOYED
- Compose/service/network/volume/health change: no backend implementation change; identity runtime availability is supplied by TICKET-009 and TICKET-010
- INFRA may deploy property binding: no for this backend Ticket
- INFRA must not start or restart application containers: yes

## Dependencies

- Blocking ticket IDs:
  - Ticket ID: TICKET-010
  - Relationship: BLOCKS
  - Required lifecycle state: DEPLOYED
  - Affected ticket ID: TICKET-013
- TICKET-008 is the hierarchy parent and Epic, not a blocking implementation dependency.
- TICKET-009 is an indirect identity infrastructure prerequisite for TICKET-010 and must be DEPLOYED before TICKET-010 deployment evidence can satisfy TICKET-013.
- TICKET-012 owns Gateway policy and is not a blocking backend implementation dependency.
- TICKET-011 is a sibling frontend implementation Ticket and is not a blocking backend implementation dependency.
- Repository dependency cycle check: acyclic

## Acceptance Criteria

- [ ] TICKET-013 is a direct Story child of TICKET-008 and targets `gx-api-account` only.
- [ ] TICKET-013 cannot enter IN_PROGRESS until TICKET-010 is DEPLOYED.
- [ ] Public account routes remain public and protected routes require valid bearer/OIDC validation.
- [ ] Issuer, audience/client context, JWK/signature, expiry, not-before, and sanitized `401`/`403` behavior match architecture-v3.
- [ ] `X-Request-ID` is generated when absent, propagated, and included in success/error responses without logging authorization data.
- [ ] Existing unchanged GX OpenAPI operations and generated models remain compatible; no operation or shared component is invented.
- [ ] TDD-006 maps exactly to TICKET-013.

## Verification

- Build command: `mvn clean test` in `gx-api-account` after TICKET-013 approval.
- Test command: JUnit 5 unit, Spring Test controller, and Spring Boot integration tests for public/protected routes and invalid-token classes.
- Deployment/health command: separate deployment lifecycle after implementation and TICKET-010 DEPLOYED.
- TDD Endpoint Curl Verification: not applicable; no new or changed GX REST endpoint signature is in scope.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-002/TICKET-013-evidence.md`
- Negative and rollback cases: issuer mismatch, wrong audience, missing/malformed/expired/revoked/unsigned token, public-route regression, contract incompatibility, correlation leakage, and configuration rollback.

## Definition of Done

- [ ] Backend bearer-validation scope is complete.
- [ ] Contract/configuration rules are satisfied.
- [ ] Unit and integration tests pass or are explicitly blocked with evidence.
- [ ] Public/protected route, correlation, and sanitized error behavior is verified.
- [ ] Evidence is recorded.
- [ ] Traceability is complete.
- [ ] Documentation and `.env.example` are updated or explicitly not applicable.
- [ ] No runtime activation or deployment occurs outside an explicit lifecycle.

## TDD Mapping

- TDD ID: TDD-006
- TDD artifact: .ai-sdlc/artifacts/tickets/requirement-002/tdds/TDD-006.md
