# Ticket

- Ticket ID: TICKET-002
- Title: Implement public dashboard message backend endpoint
- Requirement ID: requirement-001
- Architecture Version: architecture-v2
- Hierarchy Level: STORY
- Labels: BE
- Parent Ticket: TICKET-001
- Epic: TICKET-001
- Repository/Target: `gx-api-account`
- Status: BACKLOG

## Requirement Traceability

- Requirement IDs: requirement-001 / FR-001 / FR-002 / FR-003 / NFR-001
- Architecture decisions: architecture-v2 backend REST API and public route
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-001/architecture-v2/contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`

## Description

Implement the public dashboard message REST behavior in `gx-api-account` using the existing generated contract.

## Scope

### In Scope

- Public `GET /api/public/dashboard-message` endpoint.
- Exact success JSON and `Cache-Control: no-store`.
- Approved 503 and 404 behavior.
- Correlation and anonymous public logging.

### Out of Scope

- Contract additions or changes.
- Gateway CORS configuration.
- Dynamic message updates or persistence.

## API and Contract Details

- Operation ID: existing public dashboard operation
- Method: GET
- Path: `/api/public/dashboard-message`
- Shared component impact: none
- Request/response summary: anonymous request; 200 exact message; 503 stable error; 404 unknown route.
- Contract authority: `com.gx:gx-lib-api-account:1.0.0`

## Implementation Tasks

- [ ] Resolve exact contract artifact and generate build-time sources.
- [ ] Implement generated-interface controller delegate and service result.
- [ ] Return exact success JSON and `Cache-Control: no-store`.
- [ ] Map unavailable and unknown-route behavior.
- [ ] Generate/read request IDs and forward MDC correlation fields.
- [ ] Add public-route, 503, 404, correlation, and health tests.

## Prerequisites

- TDD-001 is approved for implementation scope.
- Constraint catalog provides Java, Maven, and Spring versions.
- Exact contract JAR is resolvable.

## Configuration or Test Data

- Target file/service: `gx-api-account` handwritten source and tests
- Environment variables: none for static message
- Authentication/context setup: anonymous request
- Seed data: none
- Cleanup/reset procedure: no persistent state
- Secret and personal-data rules: never log tokens or secrets

## Dependencies

- Blocking ticket IDs: none
- Dependent ticket IDs:
  - TICKET-004 — BLOCKS/ENABLES required status relationship: TICKET-004 has TICKET-002 as BLOCKING dependency
  - TICKET-005

## Acceptance Criteria

- [ ] Anonymous HTTP 200 response contains exact JSON message.
- [ ] `Cache-Control: no-store` is present.
- [ ] HTTP 503 and 404 behavior match architecture.
- [ ] Backend does not configure CORS.
- [ ] `mvn clean test` passes.

## Verification

- Build command: `mvn clean test`
- Test command: JUnit 5/Spring public route and health tests.
- Deployment/health command: liveness/readiness actuator endpoints.
- TDD Endpoint Curl Verification: applicable through TDD-001
- Evidence location: ticket completion build/test evidence.
- Negative and rollback cases: unavailable-service 503 and unknown-route 404.

## Definition of Done

- [ ] Implementation complete
- [ ] Contract or configuration rules satisfied
- [ ] Unit tests added
- [ ] Integration tests added
- [ ] Evidence recorded
- [ ] Traceability complete
- [ ] Documentation updated or not applicable

## TDD Mapping

- TDD ID: TDD-001
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-001/tdds/TDD-001.md`
