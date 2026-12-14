# Ticket

- Ticket ID: TICKET-004
- Title: Configure public Gateway route and CORS
- Requirement ID: requirement-001
- Architecture Version: architecture-v2
- Hierarchy Level: STORY
- Labels: GATEWAY
- Parent Ticket: TICKET-001
- Epic: TICKET-001
- Repository/Target: `gx-gateway`
- Status: BACKLOG

## Requirement Traceability

- Requirement IDs: requirement-001 / FR-001 / FR-002 / NFR-001
- Architecture decisions: architecture-v2 Gateway-only browser backend entry
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-001/architecture-v2/contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`

## Description

Configure the public dashboard route and CORS policy in `gx-gateway` for anonymous browser access.

## Scope

### In Scope

- Explicit public `GET /api/public/dashboard-message` route.
- Gateway-owned CORS for approved frontend origin and methods.
- Request-ID read/generate/forward/return behavior.

### Out of Scope

- Backend business logic.
- Backend CORS configuration.
- Protected route authentication.

## API and Contract Details

- Operation ID: existing public dashboard operation
- Method: GET
- Path: `/api/public/dashboard-message`
- Shared component impact: none
- Request/response summary: anonymous Gateway route to backend port 8081.
- Contract authority: existing approved contract; no change

## Implementation Tasks

- [ ] Add explicit route ID and `GET` predicate.
- [ ] Route `gx-api-account:8081` within Compose networking.
- [ ] Configure approved local CORS origin and `GET`/`OPTIONS` methods.
- [ ] Read/generate `X-Request-ID`, forward unchanged, and return in response.
- [ ] Add public route, CORS, upstream failure, and health tests.

## Prerequisites

- TICKET-002 has reached `DEV_DONE`.
- TDD-002 implementation scope.
- Spring Cloud Gateway constraint values.

## Configuration or Test Data

- Target file/service: `gx-gateway/src/main/resources/application.yml` and configuration classes
- Environment variables: frontend origin and backend service URL as approved
- Authentication/context setup: anonymous public request
- Seed data: none
- Cleanup/reset procedure: none
- Secret and personal-data rules: never log authorization headers or secrets

## Dependencies

- Blocking ticket IDs:
  - Ticket ID: TICKET-002
  - Relationship: BLOCKS
  - Required lifecycle state: DEV_DONE
- Dependent ticket IDs:
  - TICKET-005

## Acceptance Criteria

- [ ] Anonymous browser request routes successfully.
- [ ] CORS is owned only by Gateway.
- [ ] Request ID is returned and forwarded.
- [ ] Gateway health and upstream-failure tests pass.
- [ ] `mvn clean test package` passes.

## Verification

- Build command: `mvn clean test package`
- Test command: Spring/Gateway route, CORS, and health tests.
- Deployment/health command: `http://localhost:8080/actuator/health`
- TDD Endpoint Curl Verification: applicable through TDD-002
- Evidence location: ticket completion build/test evidence.
- Negative and rollback cases: upstream unavailable and rejected origin.

## Definition of Done

- [ ] Implementation complete
- [ ] Contract or configuration rules satisfied
- [ ] Unit tests added
- [ ] Integration tests added
- [ ] Evidence recorded
- [ ] Traceability complete
- [ ] Documentation updated or not applicable

## TDD Mapping

- TDD ID: TDD-002
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-001/tdds/TDD-002.md`
