# Ticket

- Ticket ID: TICKET-006
- Title: Implement dashboard API
- Hierarchy Level: SUBTASK
- Labels: BE
- Parent Ticket: TICKET-004
- Epic: TICKET-001
- Repository/Target: gx-api-account
- Status: BACKLOG
- TDD: TDD-002
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Implementation Tasks

- Implement generated dashboard API interface.
- Delegate to a service.
- Store the exact message until redeployment.
- Add request correlation and response headers.

## Acceptance Criteria

- [ ] GET `/api/public/dashboard-message` returns HTTP 200.
- [ ] JSON message equals `Hello, this is GX Bank`.
- [ ] `Cache-Control: no-store` is returned.
- [ ] X-Request-ID is returned and forwarded.

## Dependencies

- Blocking: TICKET-005 DEV_DONE.
