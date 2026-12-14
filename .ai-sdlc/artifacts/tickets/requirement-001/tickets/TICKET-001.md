# Ticket

- Ticket ID: TICKET-001
- Title: GX Bank public dashboard
- Hierarchy Level: EPIC
- Labels: CONTRACT, BE, GATEWAY, FE, INFRA, VALIDATION
- Parent Ticket:
- Epic: TICKET-001
- Repository/Target: multi-repository
- Status: BACKLOG
- TDD IDs: TDD-001, TDD-002, TDD-003, TDD-004, TDD-005, TDD-006

## Requirement Traceability

- Requirement IDs: FR-001, FR-002, FR-003, NFR-001
- Architecture: architecture-v2/overview.md
- Contract impact: no contract change
- Contract: com.gx:gx-lib-api-account:1.0.0
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Scope

Deliver the anonymous public dashboard message through frontend, Gateway, backend, and local infrastructure.

## Acceptance Criteria

- [ ] Anonymous visitor opens the dashboard and sees exact text `Hello, this is GX Bank`.
- [ ] Message is delivered through backend REST/JSON and Gateway.
- [ ] Local Docker Compose deployment is reproducible.
- [ ] All required Stories and Subtasks are closed.

## Dependencies

- No external blocking ticket.
