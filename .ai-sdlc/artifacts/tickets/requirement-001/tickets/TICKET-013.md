# Ticket

- Ticket ID: TICKET-013
- Title: Generate frontend SDK
- Hierarchy Level: SUBTASK
- Labels: FE, CONTRACT
- Parent Ticket: TICKET-012
- Epic: TICKET-001
- Repository/Target: gx-bank-ui
- Status: BACKLOG
- TDD: TDD-004
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Implementation Tasks

- Resolve contract artifact `1.0.0`.
- Extract OpenAPI YAML.
- Generate TypeScript-Axios SDK under build-generated location.
- Fail build if SDK generation or compilation fails.

## Acceptance Criteria

- [ ] Generated SDK uses `getDashboardMessage` contract details.
- [ ] Generated SDK sources are not committed.

## Dependencies

- Blocking: TICKET-003 DEV_DONE.
