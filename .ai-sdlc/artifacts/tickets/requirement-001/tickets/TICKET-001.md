# Ticket

- Ticket ID: TICKET-001
- Title: GX Bank public dashboard message
- Requirement ID: requirement-001
- Architecture Version: architecture-v2
- Hierarchy Level: EPIC
- Labels: DOCUMENTATION
- Parent Ticket: None
- Epic: TICKET-001
- Repository/Target: Cross-repository implementation scope
- Status: BACKLOG

## Requirement Traceability

- Requirement IDs: requirement-001
- Architecture decisions: architecture-v2 overview and component documents
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-001/architecture-v2/contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`

## Description

Deliver the approved anonymous GX Bank home-page dashboard message across backend, frontend, Gateway, and local infrastructure.

## Scope

### In Scope

- Public anonymous dashboard message in `Hello, this is GX Bank`.
- Existing REST contract delivery through Gateway.
- Local Docker Compose deployment.

### Out of Scope

- Contract changes.
- Authentication features.
- Message administration or dynamic updates.
- Observability implementation excluded by architecture-v2.

## API and Contract Details

- Operation ID: existing public dashboard operation
- Method: GET
- Path: `/api/public/dashboard-message`
- Shared component impact: none
- Request/response summary: no body or authentication; success returns exact message JSON.
- Contract authority: approved contract artifact and architecture-v2

## Implementation Tasks

- [ ] Ensure TICKET-002 backend behavior is complete.
- [ ] Ensure TICKET-003 frontend rendering is complete.
- [ ] Ensure TICKET-004 public Gateway routing is complete.
- [ ] Ensure TICKET-005 local Compose deployment is complete.

## Prerequisites

- Approved requirement-001.
- Activated architecture-v2.
- No unresolved clarifications.

## Configuration or Test Data

- Target file/service: cross-repository architecture scope
- Environment variables: component-specific as defined in child tickets
- Authentication/context setup: anonymous/public
- Seed data: none
- Cleanup/reset procedure: no persistent data
- Secret and personal-data rules: never commit secrets or personal data

## Dependencies

- Blocking ticket IDs: none
- Dependent ticket IDs:
  - TICKET-002
  - TICKET-003
  - TICKET-004
  - TICKET-005

## Acceptance Criteria

- [ ] Anonymous browser home page displays exact API-returned text.
- [ ] Public request traverses frontend, Gateway, and backend without authentication.
- [ ] Local Compose startup and health checks pass.
- [ ] No contract or out-of-scope feature is introduced.

## Verification

- Build command: child-ticket repository build commands.
- Test command: child-ticket unit/integration/browser tests.
- Deployment/health command: `docker compose up --build -d` and component health endpoints.
- TDD Endpoint Curl Verification: applicable through TDD-001, TDD-002, and TDD-004
- Evidence location: child-ticket build, deployment, and browser evidence.
- Negative and rollback cases: backend unavailable, unknown route, and clean Compose rollback.

## Definition of Done

- [ ] Implementation complete
- [ ] Contract or configuration rules satisfied
- [ ] Unit tests added or not applicable
- [ ] Integration tests added or not applicable
- [ ] Evidence recorded
- [ ] Traceability complete
- [ ] Documentation updated or not applicable

## TDD Mapping

- TDD IDs: TDD-001, TDD-002, TDD-003, TDD-004
- TDD artifacts: `.ai-sdlc/artifacts/tickets/requirement-001/tdds/`
