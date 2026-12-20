# TICKET-019: Configure Banking Gateway Routes and CORS

- Ticket ID: TICKET-019
- Title: Configure Banking Gateway Routes and CORS
- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Hierarchy Level: STORY
- Labels: GATEWAY, VALIDATION
- Primary Label: GATEWAY
- Parent Ticket: TICKET-014
- Epic: TICKET-014
- Repository/Target: gx-gateway
- Status: DEPLOYED
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-20T09:25:01Z
  - Is Label: false
- Assignment:
  - Specialist Agent: GATEWAY
  - Epic Branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
  - Story Branch: story/TICKET-019-banking-gateway
- Blocking Reason: cleared; TICKET-015 contract, TICKET-017 identity, and TICKET-018 backend are satisfied

## Requirement Traceability

- Requirement IDs: requirement-004
- Architecture decisions: architecture-v1 overview and backend/infra sections
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-004/architecture-v1/api-contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`

## Description

Configure `gx-gateway` protected routing for the four account/beneficiary operations, preserve approved CORS/issuer/bearer behavior, and propagate `X-Request-ID` on every success/error response.

## Scope

### In Scope

- Gateway routes for `/api/accounts` and `/api/beneficiaries` to `gx-api-account` Compose network upstream.
- Bearer forwarding, issuer/security integration, protected route policy, CORS, preflight, and request-ID propagation.
- Backend 400/422/401/403/404/409/500 status/header preservation through Gateway.
- Gateway unit/integration/contract compatibility and Dockerfile scope.

### Out of Scope

- `gx-api-account` business implementation.
- `gx-lib-api-account` contract implementation.
- Identity realm and role implementation.
- Frontend navigation/screens.
- New public host ports or backend/database exposure.

## API and Contract Details

- `POST /api/accounts` and `GET /api/accounts` route to account backend.
- `POST /api/beneficiaries` and `GET /api/beneficiaries` route to account backend.
- Every response includes `X-Request-ID`.

## Implementation Tasks

- [ ] Add protected Gateway routes for the four approved operation paths.
- [ ] Configure upstream URI to the `gx-api-account` Compose network service.
- [ ] Preserve approved bearer/OIDC validation context and forward bearer tokens only to backend route targets.
- [ ] Preserve or generate `X-Request-ID`, propagate it in success/errors, and include support-safe logging fields.
- [ ] Preserve approved CORS origins and GET/OPTIONS behavior; no wildcard or secret exposure.
- [ ] Add route/security/CORS/status/header tests and Dockerfile/image build scope.

## Prerequisites

- TICKET-015 contract artifact available and TICKET-018 DEPLOYED.
- TICKET-017 DEPLOYED for role claim validation context.
- Exact Spring Cloud Gateway/Spring constraints remain authoritative.
- `gx-gateway` on `main` and clean before development.

## Configuration or Test Data

- Target: Gateway route/security/CORS/filter/logging configuration and tests.
- Host ports: Gateway `8081`; frontend `5173`; no banking database/backend host publication.
- Synthetic bearer tokens and users only; no real credentials.
- CORS origins preserve approved localhost and 127.0.0.1 frontend origins when architecture/runtime approves both.

## Dependencies

- Blocking:
  - TICKET-015 relationship BLOCKS, required state contract artifact available
  - TICKET-017 relationship BLOCKS, required state DEPLOYED
  - TICKET-018 relationship BLOCKS, required state DEPLOYED
- Enables TICKET-020 required state DEPLOYED.
- Repository cycle: acyclic.

## Acceptance Criteria

- [ ] TICKET-019 is a direct Story child of TICKET-014 and targets only `gx-gateway`.
- [ ] The four protected operations route to `gx-api-account` and no other upstream is used.
- [ ] Bearer forwarding, role context, CORS, preflight, status preservation, and `X-Request-ID` pass tests.
- [ ] Anonymous/wrong-role/wrong-owner failures remain sanitized 401/403 and never leak data.
- [ ] No direct frontend-to-backend bypass or new host port is introduced.
- [ ] TDD-006 maps exactly to TICKET-019.

## Verification

- Build command: `mvn clean test package` in `gx-gateway` after approval.
- Test command: route, CORS, bearer, status/header, negative, and contract compatibility tests.
- Deployment/health command: Docker build and separate local deployment lifecycle after implementation.
- TDD Endpoint Curl Verification: TDD-006 executable section is authoritative.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-004/TICKET-019-evidence.md`

## Definition of Done

- [ ] Banking routes and CORS/security behavior are complete.
- [ ] Header/status and negative tests pass or are blocked with evidence.
- [ ] Dockerfile/image scope and deployment readiness are complete.
- [ ] Traceability and TDD mapping are complete.

## TDD Mapping

- TDD ID: TDD-006
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-004/tdds/TDD-006.md`
