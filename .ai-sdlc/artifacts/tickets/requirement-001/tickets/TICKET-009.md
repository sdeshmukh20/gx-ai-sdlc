# Ticket

- Ticket ID: TICKET-009
- Title: Add public Gateway route
- Hierarchy Level: SUBTASK
- Labels: GATEWAY
- Parent Ticket: TICKET-008
- Epic: TICKET-001
- Repository/Target: gx-gateway
- Status: BACKLOG
- TDD: TDD-003
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Implementation Tasks

- Add explicit GET route for `/api/public/dashboard-message`.
- Use `gx-api-account` service routing.
- Forward X-Request-ID unchanged.

## Acceptance Criteria

- [ ] Gateway route returns backend HTTP 200 anonymously.
- [ ] Backend service port is not exposed through browser routing.

## Dependencies

- Blocking: TICKET-006 DEV_DONE.
