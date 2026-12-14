# Ticket

- Ticket ID: TICKET-003
- Title: Render public dashboard message in GX Bank UI
- Requirement ID: requirement-001
- Architecture Version: architecture-v2
- Hierarchy Level: STORY
- Labels: FE
- Parent Ticket: TICKET-001
- Epic: TICKET-001
- Repository/Target: `gx-bank-ui`
- Status: BACKLOG

## Requirement Traceability

- Requirement IDs: requirement-001 / FR-001 / FR-002
- Architecture decisions: architecture-v2 frontend React/Vite public dashboard
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-001/architecture-v2/contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`

## Description

Create the public home page and render the exact API-returned dashboard message through the generated SDK.

## Scope

### In Scope

- Public home-page dashboard route.
- Generated SDK build-time integration.
- Exact message rendering.
- Loading and unavailable-service states.

### Out of Scope

- Login or protected account features.
- Direct backend URLs.
- Dynamic message updates.

## API and Contract Details

- Operation ID: existing public dashboard operation
- Method: GET
- Path: `/api/public/dashboard-message`
- Shared component impact: none
- Request/response summary: Gateway URL plus public endpoint; render response message field.
- Contract authority: exact approved contract JAR

## Implementation Tasks

- [ ] Generate TypeScript-Axios SDK before build and keep generated code uncommitted.
- [ ] Add API/service module and `VITE_GATEWAY_BASE_URL` configuration.
- [ ] Create/reuse `X-Request-ID` for anonymous API calls.
- [ ] Render exact API-returned text on the home page.
- [ ] Add loading and HTTP 503/unknown-state rendering.
- [ ] Add React Testing Library and Playwright coverage.

## Prerequisites

- TDD-003 implementation scope.
- Node.js/npm constraint values.
- Contract JAR resolution succeeds before SDK compilation.

## Configuration or Test Data

- Target file/service: `gx-bank-ui/.env.example` and frontend source
- Environment variables: `VITE_GATEWAY_BASE_URL`
- Authentication/context setup: anonymous browser session
- Seed data: none
- Cleanup/reset procedure: no persistent browser state
- Secret and personal-data rules: never commit secrets or log sensitive payloads

## Dependencies

- Blocking ticket IDs: none
- Dependent ticket IDs:
  - TICKET-005

## Acceptance Criteria

- [ ] Home page loads anonymously on host port 5173.
- [ ] Exact `Hello, this is GX Bank` text is rendered from API data.
- [ ] Loading and unavailable states are explicit.
- [ ] Build fails on contract-resolution or SDK-compilation failure.
- [ ] Vitest/RTL and Playwright tests pass.

## Verification

- Build command: `npm install && npm run build`
- Test command: component tests and Playwright browser tests.
- Deployment/health command: browser load at `http://localhost:5173/`.
- TDD Endpoint Curl Verification: not applicable; browser evidence maps to TDD-003.
- Evidence location: ticket completion build/test evidence.
- Negative and rollback cases: service unavailable and unknown route UI states.

## Definition of Done

- [ ] Implementation complete
- [ ] Contract or configuration rules satisfied
- [ ] Unit tests added
- [ ] Integration tests added
- [ ] Evidence recorded
- [ ] Traceability complete
- [ ] Documentation updated or not applicable

## TDD Mapping

- TDD ID: TDD-003
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-001/tdds/TDD-003.md`
