# Ticket

- Ticket ID: TICKET-005
- Title: Deploy public dashboard locally with Docker Compose
- Requirement ID: requirement-001
- Architecture Version: architecture-v2
- Hierarchy Level: STORY
- Labels: INFRA
- Parent Ticket: TICKET-001
- Epic: TICKET-001
- Repository/Target: `gx-infra`
- Status: BACKLOG

## Requirement Traceability

- Requirement IDs: requirement-001 / FR-001 / FR-002 / NFR-001
- Architecture decisions: architecture-v2 local Docker Compose topology
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-001/architecture-v2/contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`

## Description

Deploy the frontend, Gateway, and backend as a local Docker Compose application with approved ports and health behavior.

## Scope

### In Scope

- One application network.
- Frontend host port 5173 and Gateway host port 8080.
- Internal backend 8081.
- Health checks and startup dependencies.
- `.env.example` without secrets.

### Out of Scope

- Observability containers excluded by architecture-v2.
- MySQL provisioning.
- Backend host exposure on 8081.

## API and Contract Details

- Operation ID: existing public dashboard operation
- Method: GET
- Path: `/api/public/dashboard-message`
- Shared component impact: none
- Request/response summary: browser UI on 5173 and API through 8080.
- Contract authority: existing approved contract; no change

## Implementation Tasks

- [ ] Define explicit Compose service names and application network.
- [ ] Publish frontend 5173 and Gateway 8080 only.
- [ ] Keep backend 8081 internal.
- [ ] Add `.env.example` and startup/health dependencies.
- [ ] Use explicit reproducible image tags.
- [ ] Verify browser, API, and health behavior.

## Prerequisites

- TICKET-002, TICKET-003, and TICKET-004 have reached `DEV_DONE`.
- TDD-004 implementation scope.
- Docker/Compose constraint values are approved.

## Configuration or Test Data

- Target file/service: `gx-infra/docker-compose.yml` and `.env.example`
- Environment variables: approved host ports and service URLs
- Authentication/context setup: anonymous browser request
- Seed data: none
- Cleanup/reset procedure: `docker compose down`
- Secret and personal-data rules: never commit `.env` or credentials

## Dependencies

- Blocking ticket IDs:
  - Ticket ID: TICKET-002
  - Relationship: BLOCKS
  - Required lifecycle state: DEV_DONE
  - Ticket ID: TICKET-003
  - Relationship: BLOCKS
  - Required lifecycle state: DEV_DONE
  - Ticket ID: TICKET-004
  - Relationship: BLOCKS
  - Required lifecycle state: DEV_DONE
- Dependent ticket IDs: none

## Acceptance Criteria

- [ ] Frontend and Gateway are the only host-published ports.
- [ ] Backend 8081 remains internal.
- [ ] Health and startup dependencies pass.
- [ ] Browser/API curl verification passes.
- [ ] `.env.example` contains no real secrets.

## Verification

- Build command: `docker compose up --build -d`
- Test command: Compose startup and cross-service browser/API integration.
- Deployment/health command: frontend `/`, Gateway `/actuator/health`, backend liveness/readiness.
- TDD Endpoint Curl Verification: applicable through TDD-004
- Evidence location: ticket completion deployment evidence.
- Negative and rollback cases: stop backend and verify 503; clean Compose rollback.

## Definition of Done

- [ ] Implementation complete
- [ ] Contract or configuration rules satisfied
- [ ] Unit tests added or not applicable
- [ ] Integration tests added
- [ ] Evidence recorded
- [ ] Traceability complete
- [ ] Documentation updated or not applicable

## TDD Mapping

- TDD ID: TDD-004
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-001/tdds/TDD-004.md`
