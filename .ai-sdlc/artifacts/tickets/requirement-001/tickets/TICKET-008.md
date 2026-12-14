# Ticket

- Ticket ID: TICKET-008
- Title: Gateway public dashboard route
- Hierarchy Level: STORY
- Labels: GATEWAY
- Parent Ticket: TICKET-001
- Epic: TICKET-001
- Repository/Target: gx-gateway
- Status: BACKLOG
- TDD: TDD-003
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Scope

Configure public Gateway routing and CORS ownership.

## Acceptance Criteria

- [ ] `/api/public/dashboard-message` routes to `gx-api-account`.
- [ ] Public route requires no authentication.
- [ ] Gateway owns CORS without duplicate backend CORS.

## Dependencies

- Blocking: TICKET-001 IN_PROGRESS.
