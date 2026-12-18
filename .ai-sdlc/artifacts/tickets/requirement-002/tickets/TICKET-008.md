# TICKET-008: GX Bank Identity and Authentication Epic

- Ticket ID: TICKET-008
- Title: GX Bank Identity and Authentication Epic
- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Hierarchy Level: EPIC
- Labels: IDENTITY, VALIDATION
- Primary Label: IDENTITY
- Parent Ticket: none
- Epic: TICKET-008
- Repository/Target: gx-identity-server
- Status: awaiting_approval
- Owner Approval:
  - Status: awaiting_owner_approval
  - Approved By: null
  - Approved At: null
  - Not a Label: true

## Requirement Traceability

- Requirement IDs: requirement-002
- Architecture decisions: architecture-v3 overview, infra, backend, frontend
- Contract impact artifact: architecture-v3/api-contract-impact.yaml
- Contract artifact and version: none; no OpenAPI operation or shared component is changed

## Description

Establish one Epic boundary for GX Bank identity and authentication across the approved dedicated identity server, infrastructure topology, browser PKCE flow, Gateway protection, and backend bearer-token validation.

## Scope

### In Scope

- Custom Keycloak `26.0.5` identity server using the `gx-identity-server` repository.
- Keycloak realm `gxbank` and public browser client `gxweb` source-controlled assets.
- Tailwind `3.4.17` login and registration theme with duplicated design tokens in `gx-bank-ui`.
- MySQL `8.0.44` identity persistence with explicit local credentials outside source control.
- Docker Compose topology and architecture-v3 host publication decisions.
- OIDC Authorization Code Flow with PKCE in `gx-bank-ui`.
- Gateway and backend bearer-token validation for protected routes.
- Registration, login, duplicate-email, password, logout, persistence, and responsive browser validation.

### Out of Scope

- Social identity providers, MFA, password reset, email verification, account recovery, or external federation.
- Shared runtime CSS package or React components in Keycloak themes.
- New or changed GX OpenAPI operations or reusable OpenAPI components.
- Production identity deployment or public certificates/domains.
- Application implementation by this planning-ticket artifact.
- Runtime-profile activation or Docker startup by this ticket approval.

## API and Contract Details

- Operation ID: not-applicable
- Method: not-applicable
- Path: not-applicable
- Shared component impact: none
- Request/response summary: no GX REST contract changes; identity interactions use Keycloak protocol flows
- Contract authority: architecture-v3/api-contract-impact.yaml and existing gx-lib-api-account contract where unchanged

## Implementation Tasks

- [ ] Decompose only approved component work into later child Tickets after explicit Epic approval.
- [ ] Keep `gx-identity-server` as identity authority and exclude GX REST business APIs.
- [ ] Require separate INFRA, identity, frontend, Gateway, backend, and validation Tickets only where architecture-v3 explicitly assigns work.
- [ ] Preserve exact runtime and identity constraint values from the constraints catalog.

## Prerequisites

- Approved requirement-002 draft.
- Approved and active architecture-v3 for ticket planning.
- architecture-v2 remains unchanged and immutable.
- No unresolved requirement clarification remains.
- Architecture-v3 API contract impact reports no OpenAPI operation change.

## Configuration or Test Data

- Target file/service: Epic coordination only; child Tickets own component targets.
- Environment variables: defined only in architecture/TDD configuration contracts.
- Authentication/context setup: realm `gxbank`, public client `gxweb`, no browser secret.
- Seed data: no production or personal identity data.
- Cleanup/reset procedure: child implementation Tickets own reversible test state.
- Secret and personal-data rules: real secrets and personal data remain outside Git; local MySQL credentials are approved only for the local environment.

## Dependencies

- Blocking ticket IDs: none for Epic creation.
- Dependent ticket IDs: to be allocated and approved sequentially after TICKET-008.
- Repository dependency cycle check: acyclic.

## Acceptance Criteria

- TICKET-008 clearly limits scope to requirement-002 and architecture-v3.
- Identity remains owned by `gx-identity-server` and MySQL identity data remains isolated.
- No OpenAPI operation or shared component is invented.
- Child implementation work is not created in this approval pass.
- TDD-001 maps exactly to TICKET-008.
- Runtime activation and Docker startup require separate explicit approval.

## Verification

- Build command: not applicable at Epic planning level.
- Test command: not applicable at Epic planning level.
- Deployment/health command: not applicable at Epic planning level.
- TDD Endpoint Curl Verification: not applicable
- Evidence location: TDD-001 and later Ticket evidence locations only.
- Negative and rollback cases: no identity or contract scope may be silently substituted; architecture-v2 remains unchanged.

## Definition of Done

- [ ] Epic scope and exclusions are complete.
- [ ] Contract/configuration rules are satisfied at Epic level.
- [ ] No implementation work is falsely assigned to this planning ticket.
- [ ] TDD-001 mapping is complete.
- [ ] Requirement and architecture traceability is complete.
- [ ] One Ticket and one TDD exist for this approval gate.

## TDD Mapping

- TDD ID: TDD-001
- TDD artifact: .ai-sdlc/artifacts/tickets/requirement-002/tdds/TDD-001.md
