# Ticket

- Ticket ID: TICKET-002
- Title: Verify contract artifact and generation baseline
- Hierarchy Level: SUBTASK
- Labels: CONTRACT
- Parent Ticket: TICKET-001
- Epic: TICKET-001
- Repository/Target: gx-lib-api-account
- Status: BACKLOG
- TDD: TDD-001
- Requirement ID: requirement-001
- Architecture Version: architecture-v2

## Scope

Verify the existing contract artifact baseline and ensure backend and frontend generation succeeds. This is a leaf verification task and requires no application or contract source changes.

## Implementation Tasks

- Run the Maven contract library build.
- Confirm the JAR contains `openapi/gx-api-account.yaml`.
- Validate OpenAPI syntax and code-generation compatibility.
- Verify backend contract resolution and frontend SDK generation from the exact `1.0.0` artifact.

## Acceptance Criteria

- [ ] `mvn clean install` succeeds.
- [ ] Artifact `com.gx:gx-lib-api-account:1.0.0` resolves.
- [ ] Contract JAR contains `openapi/gx-api-account.yaml`.
- [ ] OpenAPI resource validates without contract or shared-component changes.
- [ ] Backend and frontend generation compatibility is evidenced.

## Dependencies

- Blocking: TICKET-001 at IN_PROGRESS.
