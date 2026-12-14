# Ticket

- Ticket ID: TICKET-018
- Title: Configure startup and health checks
- Hierarchy Level: SUBTASK
- Labels: INFRA, VALIDATION
- Parent Ticket: TICKET-016
- Epic: TICKET-001
- Repository/Target: gx-infra
- Status: BACKLOG
- TDD: TDD-005
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Acceptance Criteria

- [ ] Frontend root health check succeeds.
- [ ] Gateway health check succeeds.
- [ ] Backend liveness/readiness health checks succeed.
- [ ] Compose startup dependency order is reproducible.

## Dependencies

- Blocking: TICKET-017 DEV_DONE.
