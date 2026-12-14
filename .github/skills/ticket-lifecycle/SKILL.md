---
name: ticket-lifecycle
description: "Apply GX ticket lifecycle status rules. Use for status transitions, lifecycle YAML updates, reopened tickets, and CLOSED release tracking."
user-invocable: false
disable-model-invocation: false
---

# Ticket Lifecycle

## Canonical Catalog

Read `.ai-sdlc/config/ticket-lifecycle.yaml` for hierarchy-specific statuses and transitions.

## Transition Rules

- Status changes must follow the lifecycle catalog.
- Ticket status must be consistent in the ticket artifact and `ticket-index.yaml`.
- `CLOSED` requires inclusion in an approved Release Notes phase or owner-authorized closure event.
- Reopening a closed or approved ticket returns it to the permitted reopening state and records downstream review requirements.
- Never infer status from a prior conversation or an implementation statement.
- Status applicability is defined by `hierarchy_level` in `.ai-sdlc/config/ticket-lifecycle.yaml`.
- Do not apply Story, Subtask, or Epic status transitions that are not permitted for that level.

## Evidence

Record status change evidence where available:

- Commit SHA
- Build/deployment result
- QA report path
- Release notes or closure reference

## Hierarchy Status Applicability

### Epic

- `BACKLOG`
- `IN_PROGRESS`
- `CLOSED`

Epics are summary/completion records. An Epic closes only after all required child Stories are closed.

### Story

- `BACKLOG`
- `IN_PROGRESS`
- `DEV_DONE`
- `DEPLOYED`
- `QA`
- `QA_DONE`
- `CLOSED`

Stories use the full delivery lifecycle because they represent deployable or user-visible work units.

### Subtask

- `BACKLOG`
- `IN_PROGRESS`
- `DEV_DONE`
- `CLOSED`

Subtasks represent implementation or preparation units. They close when their scoped work is complete; deployment and QA are tracked by the parent Story or Workflow phases.

## Hierarchy Closure Rules

- An Epic closes only after all required child Stories are closed.
- A Subtask can close independently of sibling Subtasks but does not close its parent Story by itself.
- A Story reaches `CLOSED` only after its lifecycle and required child work are complete.
