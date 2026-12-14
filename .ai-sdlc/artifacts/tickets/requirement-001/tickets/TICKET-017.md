# Ticket

- Ticket ID: TICKET-017
- Title: Configure application containers
- Hierarchy Level: SUBTASK
- Labels: INFRA, CONFIG
- Parent Ticket: TICKET-016
- Epic: TICKET-001
- Repository/Target: gx-infra
- Status: BACKLOG
- TDD: TDD-005
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Implementation Tasks

- Configure frontend Nginx service on port 5173.
- Configure Gateway service on port 8080.
- Configure backend service internally on port 8081.
- Create application network and startup dependencies.
- Use approved constraint values and explicit image tags.

## Acceptance Criteria

- [ ] Compose service names match repository names.
- [ ] No secret values are committed.
- [ ] Backend is not browser-exposed directly.

## Dependencies

- Blocking: TICKET-007 DEV_DONE, TICKET-011 DEV_DONE, TICKET-015 DEV_DONE.
