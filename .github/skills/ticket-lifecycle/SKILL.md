---
name: ticket-lifecycle
description: "Apply GX ticket lifecycle status rules. Use for status transitions, lifecycle YAML updates, reopened tickets, and CLOSED release tracking."
user-invocable: false
disable-model-invocation: false
---

# Ticket Lifecycle

## Canonical Catalog

Read `.ai-sdlc/config/ticket-lifecycle.yaml` for statuses and transitions.

## Allowed Statuses

- `BACKLOG`
- `IN_PROGRESS`
- `DEV_DONE`
- `DEPLOYED`
- `QA`
- `QA_DONE`
- `CLOSED`

## Transition Rules

- Status changes must follow the lifecycle catalog.
- Ticket status must be consistent in the ticket artifact and `ticket-index.yaml`.
- `CLOSED` requires inclusion in an approved Release Notes phase or owner-authorized closure event.
- Reopening a closed or approved ticket returns it to the permitted reopening state and records downstream review requirements.
- Never infer status from a prior conversation or an implementation statement.

## Evidence

Record status change evidence where available:

- Commit SHA
- Build/deployment result
- QA report path
- Release notes or closure reference
