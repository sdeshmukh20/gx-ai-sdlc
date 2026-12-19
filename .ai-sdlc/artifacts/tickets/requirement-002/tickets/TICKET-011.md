# TICKET-011: Implement Frontend OIDC PKCE Authentication

- Ticket ID: TICKET-011
- Title: Implement Frontend OIDC PKCE Authentication
- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Hierarchy Level: STORY
- Labels: FE, VALIDATION
- Primary Label: FE
- Parent Ticket: TICKET-008
- Epic: TICKET-008
- Repository/Target: gx-bank-ui
- Status: IN_PROGRESS
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-19T00:00:00Z
  - is_label: false

## Requirement Traceability

- Requirement IDs: requirement-002
- Architecture decisions: architecture-v3 overview and frontend sections
- Contract impact artifact: architecture-v3/api-contract-impact.yaml
- Contract artifact and version: none; no OpenAPI operation or shared component is changed

## Description

Implement browser OIDC Authorization Code Flow with PKCE in `gx-bank-ui` for realm `gxbank` and public client `gxweb`, preserving the `/` dashboard route and secure browser authentication state.

## Scope

### In Scope

- OIDC Authorization Code Flow with PKCE against the approved Keycloak issuer.
- Browser authentication states for anonymous, authentication in progress, authenticated, and logout in progress.
- Login and logout behavior using public client `gxweb` with no browser secret.
- Post-login and post-logout routing to `http://localhost:5173/` when the local runtime profile is activated.
- Secure bearer-token use for protected Gateway requests and `X-Request-ID` propagation.
- Loading, unavailable-service, unknown-route, expired-token, invalid-token, and signed-out recovery states.
- Playwright desktop/mobile login, logout, PKCE exchange, and protected-flow verification.

### Out of Scope

- Keycloak image, realm, theme, MySQL persistence, or identity asset implementation owned by TICKET-010.
- Compose infrastructure owned by TICKET-009.
- Gateway CORS/protected-route implementation or backend bearer validation.
- New or changed GX OpenAPI operations or shared components.
- Runtime activation or Docker startup.
- Production deployment or external identity federation.

## API and Contract Details

- Operation ID: not-applicable
- Method: not-applicable
- Path: not-applicable
- Shared component impact: none
- Request/response summary: no GX REST contract change; browser authentication uses approved OIDC protocol endpoints
- Contract authority: architecture-v3/api-contract-impact.yaml and unchanged gx-lib-api-account contract

## Implementation Tasks

- [ ] Add approved non-secret OIDC and Gateway values to `gx-bank-ui/.env.example`.
- [ ] Implement PKCE authorization/code exchange against realm `gxbank` and public client `gxweb`.
- [ ] Implement login/logout and anonymous/authenticated state transitions without localStorage token storage.
- [ ] Preserve dashboard route `/` and configure `/` post-login and post-logout redirect behavior.
- [ ] Send protected API traffic through the Gateway with bearer token and `X-Request-ID`.
- [ ] Add loading, unavailable-service, unknown-route, expired-token, and invalid-token recovery states.
- [ ] Add Vitest/component and Playwright browser tests for desktop/mobile PKCE flows.
- [ ] Never log bearer tokens, authorization headers, cookies, secrets, or personal data.

## Prerequisites

- TICKET-011 is explicitly approved before implementation.
- TICKET-010 is DEPLOYED and provides the approved identity authority.
- TICKET-009 remains the infrastructure prerequisite for identity runtime availability.
- Exact constraint values remain React, Vite, TypeScript, Node.js `20.11.1`, npm `10.2.4`, Playwright, and Tailwind `3.4.17`.
- No browser client secret or real identity data is used.

## Configuration or Test Data

- Target file/service: `gx-bank-ui` React/Vite sources, `.env.example`, authentication services/state, and Playwright tests.
- Environment variables: `VITE_GATEWAY_BASE_URL`, `VITE_KEYCLOAK_ISSUER`, `VITE_KEYCLOAK_CLIENT_ID`, `VITE_POST_LOGIN_REDIRECT_URI`, `VITE_POST_LOGOUT_REDIRECT_URI`.
- Authentication/context setup: realm `gxbank`, public client `gxweb`, synthetic browser identities, no browser secret.
- Seed data: synthetic identities only; no real personal data.
- Cleanup/reset: clear browser contexts/cookies and logout test identities through controlled test cleanup.
- Secret and personal-data rules: never commit browser secrets or effective tokens; no authorization headers or personal fields in logs.

### Configuration Contract

- Consumer service: `gx-bank-ui`
- Property name: `VITE_GATEWAY_BASE_URL`, `VITE_KEYCLOAK_ISSUER`, `VITE_KEYCLOAK_CLIENT_ID`, `VITE_POST_LOGIN_REDIRECT_URI`, `VITE_POST_LOGOUT_REDIRECT_URI`
- Required: yes for browser PKCE activation
- Type: URL or public client string
- Classification: non-secret
- Approved source: architecture-v3 and owner-approved local runtime profile activation
- Secret reference: not-applicable; browser secrets are prohibited
- Validation rule: issuer `http://localhost:8180/realms/gxbank`, client `gxweb`, origin `http://localhost:5173`, and `/` redirect/logout routes
- Default: approved only by architecture-v3; no silent issuer or route substitution
- Application activation ticket: TICKET-011 after TICKET-010 DEPLOYED

### Infrastructure Prerequisite Scope

- INFRA Ticket ID: TICKET-009
- Required INFRA lifecycle state: DEPLOYED
- Compose/service/network/volume/health change: no frontend implementation change; identity runtime availability is supplied by TICKET-009 and TICKET-010
- INFRA may deploy property binding: no for this frontend Ticket
- INFRA must not start or restart application containers: yes

## Dependencies

- Blocking ticket IDs:
  - Ticket ID: TICKET-010
  - Relationship: BLOCKS
  - Required lifecycle state: DEPLOYED
  - Affected ticket ID: TICKET-011
- TICKET-008 is the hierarchy parent and Epic, not a blocking implementation dependency.
- TICKET-009 is an indirect identity infrastructure prerequisite for TICKET-010 and must be DEPLOYED before TICKET-010 implementation/deployment evidence can satisfy TICKET-011.
- Repository dependency cycle check: acyclic

## Acceptance Criteria

- [ ] TICKET-011 is a direct Story child of TICKET-008 and targets `gx-bank-ui` only.
- [ ] TICKET-011 cannot enter IN_PROGRESS until TICKET-010 is DEPLOYED.
- [ ] Authorization Code Flow with PKCE uses realm `gxbank`, public client `gxweb`, and no browser secret.
- [ ] Login/logout and `/` post-login/post-logout behavior work with the approved Vite origin.
- [ ] Protected API requests use the Gateway, bearer token, and `X-Request-ID`; expired/invalid tokens do not expose protected fallback behavior.
- [ ] Mobile/desktop Playwright and component tests pass with no layout overflow and sanitized identity errors.
- [ ] No GX REST operation, shared OpenAPI component, identity-server implementation, or infrastructure activation is introduced.
- [ ] TDD-004 maps exactly to TICKET-011.

## Verification

- Build command: repository-approved frontend build and generated-SDK validation only after TICKET-011 approval.
- Test command: Vitest/component tests and Playwright browser tests against the explicitly activated identity/runtime profile.
- Deployment/health command: separate deployment lifecycle after TICKET-010 DEPLOYED.
- TDD Endpoint Curl Verification: not applicable; no GX REST/OpenAPI endpoint is changed. Browser protocol verification is in TDD-004 Playwright scope.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-002/TICKET-011-evidence.md`
- Negative and rollback cases: issuer/redirect mismatch, browser secret, missing/expired/invalid token, logout failure, unavailable Gateway/Keycloak, log leakage, and layout overflow.

## Definition of Done

- [ ] Frontend PKCE implementation scope is complete.
- [ ] Contract or configuration rules are satisfied.
- [ ] Unit/component tests pass or are explicitly blocked with evidence.
- [ ] Integration/Playwright tests pass or are explicitly blocked with evidence.
- [ ] Evidence is recorded.
- [ ] Traceability is complete.
- [ ] Documentation and `.env.example` are complete.
- [ ] No runtime activation or deployment occurs outside an explicit lifecycle.

## TDD Mapping

- TDD ID: TDD-004
- TDD artifact: .ai-sdlc/artifacts/tickets/requirement-002/tdds/TDD-004.md

- PR Merge Record:
  - PR: https://github.com/sdeshmukh20/gx-bank-ui/pull/3
  - PR Number: 3
  - Merge Commit: 9bf2762a4ab3d6d9e819ebd12b70de21b322047d
  - Source Branch: story/TICKET-011-frontend-auth
  - Target Epic Branch: feature/TICKET-008-identity
  - Merge Timestamp: 2026-12-19T09:44:59Z
