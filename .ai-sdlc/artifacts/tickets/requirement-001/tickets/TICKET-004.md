# Ticket

- Ticket ID: TICKET-004
- Title: Backend public dashboard API
- Hierarchy Level: STORY
- Labels: BE
- Parent Ticket: TICKET-001
- Epic: TICKET-001
- Repository/Target: gx-api-account
- Status: BACKLOG
- TDD: TDD-002
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Scope

Implement generated REST API interfaces and public dashboard message service.

## Acceptance Criteria

- [ ] GET `/api/public/dashboard-message` is anonymous.
- [ ] Exact approved message is returned.
- [ ] HTTP 503 and 404 behavior follow architecture.

## Dependencies

- Blocking: TICKET-001 IN_PROGRESS.
