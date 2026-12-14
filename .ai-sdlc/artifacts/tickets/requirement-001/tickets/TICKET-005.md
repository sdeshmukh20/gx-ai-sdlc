# Ticket

- Ticket ID: TICKET-005
- Title: Integrate contract artifact
- Hierarchy Level: SUBTASK
- Labels: BE, CONTRACT
- Parent Ticket: TICKET-004
- Epic: TICKET-001
- Repository/Target: gx-api-account
- Status: BACKLOG
- TDD: TDD-002
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Implementation Tasks

- Resolve exact contract Maven artifact.
- Configure OpenAPI Generator Maven plugin.
- Generate API interfaces and DTOs.

## Acceptance Criteria

- [ ] Maven dependency resolves `com.gx:gx-lib-api-account:1.0.0`.
- [ ] Generated interfaces compile.
- [ ] Generated sources are not committed.

## Dependencies

- Blocking: TICKET-002 DEV_DONE.
