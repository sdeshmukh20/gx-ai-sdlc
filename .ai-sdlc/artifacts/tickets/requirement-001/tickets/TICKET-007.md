# Ticket

- Ticket ID: TICKET-007
- Title: Add backend tests
- Hierarchy Level: SUBTASK
- Labels: BE, VALIDATION
- Parent Ticket: TICKET-004
- Epic: TICKET-001
- Repository/Target: gx-api-account
- Status: BACKLOG
- TDD: TDD-002
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Implementation Tasks

- Add JUnit 5 unit tests.
- Add Spring controller/integration tests.
- Test public route, 404, 503, health, and X-Request-ID.

## Acceptance Criteria

- [ ] `mvn test` passes.
- [ ] Anonymous public route test passes.
- [ ] Exact response text is asserted.

## Dependencies

- Blocking: TICKET-006 DEV_DONE.
