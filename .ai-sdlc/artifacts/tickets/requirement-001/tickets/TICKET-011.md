# Ticket

- Ticket ID: TICKET-011
- Title: Add Gateway health verification
- Hierarchy Level: SUBTASK
- Labels: GATEWAY, VALIDATION
- Parent Ticket: TICKET-008
- Epic: TICKET-001
- Repository/Target: gx-gateway
- Status: BACKLOG
- TDD: TDD-003
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Acceptance Criteria

- [ ] Gateway `/actuator/health` or approved health endpoint returns UP.
- [ ] Public route remains available while authenticated routes are absent.

## Dependencies

- Blocking: TICKET-009 DEV_DONE.
