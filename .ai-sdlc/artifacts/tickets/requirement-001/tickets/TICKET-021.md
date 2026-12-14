# Ticket

- Ticket ID: TICKET-021
- Title: Verify anonymous dashboard flow
- Hierarchy Level: SUBTASK
- Labels: VALIDATION, TEST-DATA
- Parent Ticket: TICKET-019
- Epic: TICKET-001
- Repository/Target: browser and Gateway
- Status: BACKLOG
- TDD: TDD-006
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Prerequisites

- No authentication setup is required.
- Use a unique X-Request-ID.
- Backend and Gateway must be healthy.

## Execution Sequence

1. Open `http://localhost:5173/`.
2. Verify browser requests `/api/public/dashboard-message` through Gateway.
3. Verify HTTP 200 response.
4. Verify exact rendered text.
5. Verify unavailable-service behavior when backend is stopped.

## Acceptance Criteria

- [ ] Anonymous browser flow succeeds.
- [ ] No login or bearer token is required.
- [ ] Exact message text is displayed.
- [ ] Request correlation is preserved.

## Dependencies

- Blocking: TICKET-020 DEV_DONE.
