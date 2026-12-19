# TICKET-010: Implement Custom Identity Server and gxbank Realm

- Ticket ID: TICKET-010
- Title: Implement Custom Identity Server and gxbank Realm
- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Hierarchy Level: STORY
- Labels: IDENTITY, VALIDATION
- Primary Label: IDENTITY
- Parent Ticket: TICKET-008
- Epic: TICKET-008
- Repository/Target: gx-identity-server
- Status: DEPLOYED
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-19T00:00:00Z
  - is_label: false
- Deployment:
  - Owner Confirmed: true
  - Owner Confirmed At: 2026-12-19T07:04:40Z
  - Redacted Configuration Hash: 5cf69b8238fc694824b3e662c63eab656a72581fcab3ed56ed033b31ff047664
  - Health: MySQL healthy; Keycloak Docker healthy
  - OIDC Issuer: http://localhost:8180/realms/gxbank
  - Login Endpoint: HTTP 302

## Requirement Traceability

- Requirement IDs: requirement-002
- Architecture decisions: architecture-v3 overview, infra, frontend, and backend sections
- Contract impact artifact: architecture-v3/api-contract-impact.yaml
- Contract artifact and version: none; no OpenAPI operation or shared component is changed

## Description

Implement the dedicated custom identity server for `gxbank`: Keycloak `26.0.5`, `gxweb` public browser client, source-controlled realm/client assets, Tailwind `3.4.17` login and registration themes, and MySQL `8.0.44` identity persistence.

## Scope

### In Scope

- Custom Keycloak image build in `gx-identity-server`.
- Source-controlled `gxbank` realm and `gxweb` public browser-client JSON.
- Tailwind `3.4.17` login and registration theme assets with duplicated design tokens.
- Registration fields, duplicate-email sanitized feedback, password validation, login, logout, and registration continuation to login.
- Controlled startup reconciliation and identity persistence using TICKET-009 infrastructure.
- Identity-specific unit, integration, browser, persistence, and secret/configuration validation.

### Out of Scope

- GX REST API operations or OpenAPI model changes.
- React components inside Keycloak themes or shared CSS packages.
- Browser PKCE application code, Gateway policy, and backend bearer validation.
- TICKET-009 infrastructure deployment or runtime/container activation.
- Production deployment, external identity federation, MFA, password reset, or account recovery.

## API and Contract Details

- Operation ID: not-applicable
- Method: not-applicable
- Path: not-applicable
- Shared component impact: none
- Request/response summary: no GX REST contract changes
- Contract authority: architecture-v3/api-contract-impact.yaml

## Implementation Tasks

- [ ] Build the custom Keycloak `26.0.5` image and Tailwind `3.4.17` theme assets.
- [ ] Add source-controlled `gxbank` realm and `gxweb` public browser-client JSON with no secrets or private keys.
- [ ] Configure MySQL `8.0.44` persistence using external database credentials supplied outside Git.
- [ ] Implement registration, login, duplicate-email, password, logout, and registration-to-login continuation behavior.
- [ ] Implement controlled startup reconciliation and reversible restart/persistence behavior.
- [ ] Add identity theme/build/configuration tests and browser protocol verification.
- [ ] Preserve correlation and never log tokens, credentials, authorization headers, or effective secret values.

## Prerequisites

- TICKET-009 is DEPLOYED and provides MySQL/Keycloak runtime availability.
- Requirement-002 and architecture-v3 are approved and active.
- `gx-identity-server` repository is on the approved source branch and clean before development work begins.
- Database and browser issuer values come from approved external/local configuration, never source control.

## Configuration or Test Data

- Target: custom image, theme sources, realm/client JSON, startup import, and non-secret `.env.example` names.
- Environment variables: KEYCLOAK_REALM=gxbank, KEYCLOAK_BROWSER_CLIENT_ID=gxweb, KEYCLOAK_DB_USER, KEYCLOAK_DB_PASSWORD, KEYCLOAK_HOST_URL.
- Authentication/context setup: realm `gxbank`, public client `gxweb`, no browser secret, PKCE for later browser integration.
- Seed data: synthetic identities only; no real personal data.
- Cleanup/reset: delete test identities through controlled test cleanup; no destructive identity volume reset by this Ticket.
- Secret and personal-data rules: credentials/private keys outside Git; no real passwords or personal records.

## Dependencies

- Blocking ticket IDs:
  - Ticket ID: TICKET-009
  - Relationship: BLOCKS
  - Required lifecycle state: DEPLOYED
  - Affected ticket ID: TICKET-010
- TICKET-008 is the hierarchy parent and Epic, not a blocking implementation dependency.
- Dependent ticket IDs:
  - TICKET-010 may enable later frontend, Gateway, and backend identity integration Tickets after implementation and deployment evidence as separately approved.
- Repository dependency cycle check: acyclic

## Acceptance Criteria

- [ ] TICKET-010 is a direct Story child of TICKET-008 and targets `gx-identity-server` only.
- [ ] TICKET-010 cannot enter IN_PROGRESS until TICKET-009 is DEPLOYED.
- [ ] Custom image uses Keycloak `26.0.5`, Tailwind `3.4.17`, realm `gxbank`, and public client `gxweb` exactly.
- [ ] Registration fields, duplicate-email feedback, login, logout, password validation, and registration continuation to login are implemented and tested.
- [ ] Realm/client reconciliation is controlled and source-controlled JSON contains no secrets or private keys.
- [ ] Identity MySQL `8.0.44` persistence uses external credentials and remains isolated from application databases.
- [ ] No GX REST operation, shared OpenAPI component, frontend application route, Gateway policy, or backend bearer policy is introduced.
- [ ] TDD-003 maps exactly to TICKET-010.

## Verification

- Build command: build and validate the custom Keycloak/Tailwind image using the repository's approved build process; no unapproved runtime activation is permitted before TICKET-009 DEPLOYED.
- Test command: identity unit/build validation and Playwright or integration browser tests only after the approved identity runtime is available.
- Deployment/health command: separate deployment lifecycle after TICKET-009 DEPLOYED and explicit owner deployment approval.
- TDD Endpoint Curl Verification: not applicable; no GX REST endpoint is changed.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-002/TICKET-010-evidence.md`
- Negative and rollback cases: missing secret, issuer mismatch, duplicate email, invalid credentials, reconciliation drift, theme build failure, and identity persistence rollback.

## Definition of Done

- [ ] Identity image/theme/realm scope complete.
- [ ] Configuration and secret rules satisfied.
- [ ] Unit tests added or not applicable.
- [ ] Integration/browser tests passed or explicitly blocked with evidence.
- [ ] Contract compatibility verified as unchanged.
- [ ] Traceability complete.
- [ ] Documentation and evidence updated.
- [ ] No infrastructure or application runtime activation occurs outside an explicit deployment lifecycle.

## TDD Mapping

- TDD ID: TDD-003
- TDD artifact: .ai-sdlc/artifacts/tickets/requirement-002/tdds/TDD-003.md

## Story Pull Request Merge

- PR Number: 1
- Merge Commit: `0dd9d668b9cef229309e539eac2819037b3ebd48`
- Source Branch: `story/TICKET-010-identity`
- Base Epic Branch: `feature/TICKET-008-identity`
- Merge Timestamp: 2026-12-19T06:54:54Z
- PR URL: https://github.com/sdeshmukh20/gx-identity-server/pull/1
- Lifecycle Status: DEV_DONE (merge does not imply deployment)
