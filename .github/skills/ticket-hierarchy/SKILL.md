---
name: ticket-hierarchy
description: "Apply Epic, Story, and Subtask hierarchy rules for GX Ticket Agent work. Use for ticket decomposition, parent-child relationships, hierarchy levels, labels, and stable IDs."
user-invocable: false
disable-model-invocation: false
---

# Ticket Hierarchy

## Global Scope Rule

Create tickets only for work explicitly required by the approved requirement and activated architecture.

Do not create additional tickets for inferred implementation, deployment, QA, validation, baseline, or documentation work that is already owned by another ticket or lifecycle phase. Assign work to the existing component ticket where it belongs. If approved scope leaves an unassigned requirement, stop and ask for clarification rather than inventing a ticket.

Use the hierarchy and TDD skills only to organize explicitly required work; hierarchy level and lifecycle status do not create new scope.

## Structure

```text
Epic
├── Story
│   └── Subtask
└── Subtask
```

A Subtask may be created directly under an Epic when the work is a single verification or baseline task with no child work of its own. A Subtask may also remain under a Story for implementation decomposition.

## IDs

- Ticket IDs use sequential system-wide `TICKET-NNN` values, not requirement-scoped values.
- Before allocating each Ticket, scan every requirement Ticket index and Ticket artifact, select the highest existing numeric ID, and add one.
- Never reuse or infer an ID already used in another requirement.
- Stop and clarify on any collision or allocator ambiguity.
- Preserve IDs when reopening or revising tickets.

## Hierarchy Level and Labels

- `hierarchy_level` defines structure: `EPIC`, `STORY`, or `SUBTASK`.
- `labels` classify work and may include:
  - `BE`
  - `FE`
  - `GATEWAY`
  - `INFRA`
  - `BE_API_SPEC`
  - `CONFIG`
  - `TEST-DATA`
  - `DOCUMENTATION`
  - `VALIDATION`
- Hierarchy levels are never used as work labels.
- A ticket may have multiple labels but one primary component label.

## Parent Rules

- Every Epic references requirement and architecture overview IDs.
- Every Story references exactly one Epic and relevant component architecture.
- Every Subtask references exactly one parent (Story or Epic) and one repository or configuration target.
- Child tickets inherit parent scope and cannot introduce out-of-scope work.

## BE_API_SPEC Label Rules

- The `BE_API_SPEC` label is applicable only to `gx-lib-api-*` repositories and Tickets whose implementation scope owns the API specification library.
- Backend, frontend, Gateway, infrastructure, and validation consumer Tickets must not carry the `BE_API_SPEC` label merely because they consume or validate an API specification artifact.
- If a Ticket uses `BE_API_SPEC` for another repository, stop and raise a blocking clarification; do not silently relabel or split scope.

## Owner Approval Attribute

- Every Ticket has a separate `owner_approval` attribute; it must never be placed in `labels`.
- The field contains `status`, `approved_by`, and `approved_at`.
- Before explicit owner approval: `status: awaiting_approval` and `owner_approval.status: awaiting_owner_approval`.
- On explicit owner approval: `owner_approval.status: approved`, `approved_by: owner`, `approved_at` is UTC ISO 8601, and Ticket `status: APPROVED`.
- Approval does not invent or change hierarchy, labels, parent, repository, or implementation scope.
