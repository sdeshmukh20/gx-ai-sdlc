# Technical Design Document

- TDD ID:
- Requirement ID:
- Architecture Version:
- Ticket IDs:
- Status: draft | approved

## Scope

### In Scope

- [ ]

### Out of Scope

- [ ]

## Architecture and Component Impact

- Component:
- Repository:
- Contracts:
- Infrastructure:

## Prerequisites

- [ ]

## Implementation Sequence

1.

## Configuration and Test Data

- Target files/services:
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
- INFRA Ticket ID: TICKET-NNN | not-applicable
- INFRA activation boundary: binding-only | deployed-infrastructure | not-applicable
- BE/FE application activation: required | not-applicable
- Deployment manifest template: `.ai-sdlc/templates/deployment-manifest.yaml`
- Manifest location: `<repository>/deployments/TICKET-NNN.yaml`
- INFRA manifest scope: infrastructure services, topology, infrastructure properties, and infrastructure secret references only
- BE/FE/Gateway manifest scope: self-service image, self-service properties, and self-service secret references only
- Application manifest must not provision infrastructure owned by an INFRA Ticket
- INFRA Ticket must not build or activate application images from dependent repositories

## Testing and Verification

- Unit tests:
- Integration tests:
- Contract tests:
- Deployment/health checks:
- Evidence location:
- Negative and rollback cases:

## Endpoint Curl Verification

- Applicable: yes | no
- Base URL or environment variable:
- Auth/setup prerequisites:

```sh
set -euo pipefail

# Add only the dynamically required numbered setup and endpoint steps.
```

- Step expectations:
  - Step 1:
  - Step 2:

## Acceptance Criteria

- [ ]

## Ticket Mapping

- Ticket IDs:
- Mapping rationale:

## Traceability

- Requirement IDs:
- Architecture decisions:
- Contract operations/components:
- Dependency ticket IDs:
