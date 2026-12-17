# Ticket

- Ticket ID:
- Title:
- Requirement ID:
- Architecture Version:
- Hierarchy Level: EPIC | STORY | SUBTASK
- Labels: BE | FE | GATEWAY | INFRA | BE_API_SPEC | CONFIG | TEST-DATA | DOCUMENTATION | VALIDATION
- Primary Label:
- Parent Ticket:
- Epic:
- Repository/Target:
- Status: BACKLOG

## Requirement Traceability

- Requirement IDs:
- Architecture decisions:
- Contract impact artifact:
- Contract artifact and version:

## Description

## Scope

### In Scope

- [ ]

### Out of Scope

- [ ]

## API and Contract Details

- Operation ID:
- Method:
- Path:
- Shared component impact:
- Request/response summary:
- Contract authority:

## Implementation Tasks

- [ ]

## Prerequisites

- [ ]

## Configuration or Test Data

- Target file/service:
- Environment variables:
- Authentication/context setup:
- Seed data:
- Cleanup/reset procedure:
- Secret and personal-data rules:

### Configuration Contract

- Consumer service:
- Property name:
- Required: yes | no
- Type:
- Classification: secret | non-secret
- Approved source: architecture | owner | infra | test-data
- Secret reference: required | not-applicable
- Validation rule:
- Default: approved | none
- Application activation ticket:

### Infrastructure Prerequisite Scope

- INFRA Ticket ID: TICKET-NNN | not-applicable
- Required INFRA lifecycle state: DEPLOYED | not-applicable
- Compose/service/network/volume/health change:
- INFRA may deploy property binding: yes | no
- INFRA must not start or restart application containers: yes | no

### Deployment Manifest (optional)

- Template: `.ai-sdlc/templates/deployment-manifest.yaml`
- Repository convention: `<repository>/deployment-manifest.yaml`
- Manifest owner repository:
- Manifest owner label: INFRA | BE | FE | GATEWAY | not-applicable
- Deployment type: infra | component | not-applicable
- Consumer service:
- Infrastructure dependencies:
- Component image: required | not-applicable
- Secret references only: yes
- Owner confirmation: required | not-required
- Manifest reviewed in Story PR: yes | not-applicable

## Dependencies

- Blocking ticket IDs:
  - Ticket ID:
  - Relationship: BLOCKS | ENABLES
  - Required lifecycle state:
- Dependent ticket IDs:
  - [ ]

## Acceptance Criteria

- [ ]

## Verification

- Build command:
- Test command:
- Deployment/health command:
- TDD Endpoint Curl Verification: applicable | not applicable
- Evidence location:
- Negative and rollback cases:

## Definition of Done

- [ ] Implementation complete
- [ ] Contract or configuration rules satisfied
- [ ] Unit tests added or not applicable
- [ ] Integration tests added or not applicable
- [ ] Evidence recorded
- [ ] Traceability complete
- [ ] Documentation updated or not applicable

## TDD Mapping

- TDD ID:
- TDD artifact:
