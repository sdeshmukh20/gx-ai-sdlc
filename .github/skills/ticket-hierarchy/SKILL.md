---
name: ticket-hierarchy
description: "Apply Epic, Story, and Subtask hierarchy rules for GX Ticket Agent work. Use for ticket decomposition, parent-child relationships, stable IDs, and ticket types."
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
- Ticket IDs never include type prefixes.
- Preserve IDs when reopening or revising tickets.

## Types

The `type` attribute identifies implementation intent:

- `EPIC`
- `STORY`
- `SUBTASK`
- `BE`
- `FE`
- `GATEWAY`
- `INFRA`
- `CONTRACT`
- `CONFIG`
- `TEST-DATA`
- `DOCUMENTATION`
- `VALIDATION`

A hierarchical level and technical type are separate fields.

## Parent Rules

- Every Epic references requirement and architecture overview IDs.
- Every Story references exactly one Epic and relevant component architecture.
- Every Subtask references exactly one Story and one repository or configuration target.
- Child tickets inherit parent scope and cannot introduce out-of-scope work.
