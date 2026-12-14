---
name: ticket-hierarchy
description: "Apply Epic, Story, and Subtask hierarchy rules for GX Ticket Agent work. Use for ticket decomposition, parent-child relationships, hierarchy levels, labels, and stable IDs."
user-invocable: false
disable-model-invocation: false
---

# Ticket Hierarchy

## Structure

```text
Epic
└── Story
    └── Subtask
```

## IDs

- Ticket IDs use sequential requirement-scoped `TICKET-NNN` values.
- Allocation starts at `001` and proceeds across all hierarchy levels.
- Ticket IDs never include hierarchy or label prefixes.
- Preserve IDs when reopening or revising tickets.

## Hierarchy Level and Labels

- `hierarchy_level` defines structure: `EPIC`, `STORY`, or `SUBTASK`.
- `labels` classify work and may include:
  - `BE`
  - `FE`
  - `GATEWAY`
  - `INFRA`
  - `CONTRACT`
  - `CONFIG`
  - `TEST-DATA`
  - `DOCUMENTATION`
  - `VALIDATION`
- Hierarchy levels are never used as work labels.
- A ticket may have multiple labels but one primary component label.

## Parent Rules

- Every Epic references requirement and architecture overview IDs.
- Every Story references exactly one Epic and relevant component architecture.
- Every Subtask references exactly one Story and one repository or configuration target.
- Child tickets inherit parent scope and cannot introduce out-of-scope work.
