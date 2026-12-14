# Ticket

- Ticket ID: TICKET-014
- Title: Implement dashboard page
- Hierarchy Level: SUBTASK
- Labels: FE
- Parent Ticket: TICKET-012
- Epic: TICKET-001
- Repository/Target: gx-bank-ui
- Status: BACKLOG
- TDD: TDD-004
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Implementation Tasks

- Add home-page route and dashboard component.
- Call generated API SDK through Gateway base URL.
- Render exact message text.
- Render loading and unavailable states.

## Acceptance Criteria

- [ ] Home page renders `Hello, this is GX Bank`.
- [ ] No direct backend service request is used.
- [ ] X-Request-ID is sent for API calls.

## Dependencies

- Blocking: TICKET-013 DEV_DONE.
