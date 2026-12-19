# TICKET-012: Implement Gateway OIDC CORS and Protected-Route Policy

- Ticket ID: TICKET-012
- Title: Implement Gateway OIDC CORS and Protected-Route Policy
- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Hierarchy Level: STORY
- Labels: GATEWAY, VALIDATION
- Primary Label: GATEWAY
- Parent Ticket: TICKET-008
- Epic: TICKET-008
- Repository/Target: gx-gateway
- Status: QA_DONE
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-19T17:13:07Z
- Lifecycle: QA_DONE
- Reopened:
  - Status: true
  - Reopened By: owner
  - Reopened At: 2026-12-19T17:06:59Z
  - Reason: Reopen TICKET-012 for deterministic Maven timeout defect remediation
  - Defect: DEF-TICKET-012-QA-001
  - Defect Status: CLOSED
- Deployment:
  - Status: DEPLOYED
  - Owner Confirmation: approved
  - Image: gx-gateway:ticket-012-local
  - Container: gx-gateway-ticket-012
  - Host Port: 8081
  - Health: /actuator/health UP
- PR:
  - Number: 4
  - Merge Commit: f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3

## Requirement Traceability

- Requirement IDs: requirement-002
- Architecture decisions: architecture-v3 overview and backend sections
- Contract impact artifact: architecture-v3/api-contract-impact.yaml
- Contract artifact and version: none; no OpenAPI operation or shared component is changed

## Description

Implement Gateway ownership of CORS and OIDC bearer protection for protected browser traffic while preserving explicitly public routes. Validate `gxbank` issuer, `gxweb` public-client audience context, signature, expiry, and not-before claims without inventing protected route signatures not resolved by the approved architecture.

## Scope

### In Scope

- Gateway CORS allowance for `http://localhost:5173` in the local activation profile.
- Preserve public route behavior and prevent public routes from inheriting protected security rules accidentally.
- Add bearer/OIDC policy integration for protected routes only when exact route scope is explicitly resolved from implementation configuration.
- Sanitize missing, malformed, expired, invalid-signature, wrong-issuer/audience, and revoked-token failures to HTTP 401/403.
- Forward `X-Request-ID` unchanged and return it in success and error responses.
- Add Gateway unit and Spring integration coverage for public and protected policy behavior.

### Out of Scope

- Identity image, realm, theme, or MySQL implementation owned by TICKET-010.
- Infrastructure Compose topology owned by TICKET-009.
- Frontend PKCE state owned by TICKET-011.
- Backend bearer implementation for `gx-api-*` owned by a later separate Ticket.
- New or changed GX OpenAPI operations or shared components.
- Production deployment or runtime activation.

## API and Contract Details

- Operation ID: not-applicable
- Method: not-applicable
- Path: not-applicable
- Shared component impact: none
- Request/response summary: no GX REST contract change; route security and CORS behavior only
- Contract authority: architecture-v3/api-contract-impact.yaml and unchanged gx-lib-api-account contract

## Implementation Tasks

- [ ] Configure environment-specific CORS for the approved Vite origin `http://localhost:5173`.
- [ ] Preserve public route predicates and ensure explicit public-route bypass behavior.
- [ ] Integrate issuer/JWK, signature, expiry, not-before, and audience/client-context validation using approved Keycloak values.
- [ ] Implement sanitized 401/403 failures and preserve/return `X-Request-ID`.
- [ ] Add structured Gateway correlation logs without bearer tokens, authorization headers, cookies, or secrets.
- [ ] Add unit and Spring integration tests for public/protected routing, invalid/missing/expired tokens, CORS, and health behavior.

## Prerequisites

- TICKET-012 is explicitly approved before implementation.
- TICKET-010 is DEPLOYED and provides realm `gxbank`, public client `gxweb`, issuer, and JWK availability.
- TICKET-009 is DEPLOYED as the identity infrastructure prerequisite; it is not owned by this Ticket.
- Exact constraint values remain Java `17.0.17`, Zulu, Spring Boot `3.5.7`, Spring Cloud `2025.0.1`, and Spring Cloud Gateway enabled.
- `gx-gateway` repository is on the approved source branch and clean before development work begins.

## Configuration or Test Data

- Target file/service: `gx-gateway` route, security, CORS, filter, and test configuration.
- Environment variables: approved Keycloak issuer, realm, public client, and local Vite origin values supplied outside source control where environment-specific.
- Authentication/context setup: realm `gxbank`, public client `gxweb`, synthetic identities and tokens, no browser secret.
- Seed data: no real identities or personal data.
- Cleanup/reset: no destructive infrastructure reset; test contexts and synthetic tokens are isolated and discarded.
- Secret and personal-data rules: never commit effective tokens, credentials, private keys, or authorization headers.

### Configuration Contract

- Consumer service: `gx-gateway`
- Property name: approved issuer/JWK and frontend origin properties
- Required: yes for protected-route activation
- Type: URL or origin string
- Classification: non-secret
- Approved source: architecture-v3 and owner-approved local runtime profile activation
- Secret reference: not-applicable
- Validation rule: issuer `http://localhost:8180/realms/gxbank`, CORS origin `http://localhost:5173`, public routes remain public
- Default: approved only by architecture-v3; no silent issuer or route substitution
- Application activation ticket: TDD/Ticket lifecycle separate from implementation

### Infrastructure Prerequisite Scope

- INFRA Ticket ID: TICKET-009
- Required INFRA lifecycle state: DEPLOYED
- Compose/service/network/volume/health change: no Gateway implementation change; identity runtime availability is supplied by TICKET-009 and TICKET-010
- INFRA may deploy property binding: no for this Gateway Ticket
- INFRA must not start or restart application containers: yes

## Dependencies

- Blocking ticket IDs:
  - Ticket ID: TICKET-010
  - Relationship: BLOCKS
  - Required lifecycle state: DEPLOYED
  - Affected ticket ID: TICKET-012
- TICKET-008 is the hierarchy parent and Epic, not a blocking implementation dependency.
- TICKET-009 is an indirect infrastructure prerequisite for TICKET-010 and must be DEPLOYED before TICKET-010 deployment evidence can satisfy TICKET-012.
- TICKET-011 is a sibling frontend implementation Ticket and is not a blocking Gateway implementation dependency.
- Repository dependency cycle check: acyclic

## Acceptance Criteria

- [ ] TICKET-012 is a direct Story child of TICKET-008 and targets `gx-gateway` only.
- [ ] TICKET-012 cannot enter IN_PROGRESS until TICKET-010 is DEPLOYED.
- [ ] CORS allows the approved Vite origin and public routes remain explicitly public.
- [ ] Protected policy validates issuer, audience/client context, signature, expiry, and not-before with sanitized 401/403 failures.
- [ ] `X-Request-ID` is forwarded unchanged and included in Gateway success/error responses without logging authorization data.
- [ ] No protected route signature or GX OpenAPI operation is invented by this Ticket.
- [ ] TDD-005 maps exactly to TICKET-012.

## Verification

- Build command: repository-approved Maven build and Gateway unit tests after TICKET-012 approval.
- Test command: Spring Test/Gateway integration tests for public/protected routes, CORS, invalid/missing/expired tokens, issuer/JWK drift, and correlation.
- Deployment/health command: separate deployment lifecycle after implementation and TICKET-010 DEPLOYED.
- TDD Endpoint Curl Verification: not applicable; no new or changed GX REST endpoint signature is in scope.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-002/TICKET-012-evidence.md`
- Negative and rollback cases: issuer mismatch, wrong audience, missing/expired/malformed/revoked token, unsigned token, CORS mismatch, public-route regression, and correlation leakage.

## Definition of Done

- [ ] Gateway CORS and public/protected policy scope is complete.
- [ ] Contract/configuration rules are satisfied.
- [ ] Unit and integration tests pass or are explicitly blocked with evidence.
- [ ] X-Request-ID and structured logging behavior is verified.
- [ ] Evidence is recorded.
- [ ] Traceability is complete.
- [ ] Documentation is updated or not applicable.
- [ ] No runtime activation or deployment occurs outside an explicit lifecycle.

## TDD Mapping

- TDD ID: TDD-005
- TDD artifact: .ai-sdlc/artifacts/tickets/requirement-002/tdds/TDD-005.md
