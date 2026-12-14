---
name: tdd-planning
description: "Create Technical Design Documents for GX ticket scope. Use before Epic, Story, and Subtask decomposition to define component implementation, prerequisites, sequencing, contracts, testing, and ticket mappings."
user-invocable: false
disable-model-invocation: false
---

# TDD Planning

## Purpose

Create component TDD scope before ticket decomposition. The TDD converts approved requirement, architecture, constraints, and contract impact into implementation-ready scope.

## TDD IDs

- Allocate sequential `TDD-NNN` IDs by requirement.
- Start at `001`.
- Preserve IDs across reopening or revision cycles.

## Required TDD Sections

- Scope and exclusions
- Repository/component responsibility
- Contract artifact and version
- New operations
- Changed operations
- Shared component impact
- API signatures and authority
- Prerequisites
- Implementation sequence
- Configuration/test data
- Unit, integration, contract, deployment, and negative tests
- Acceptance criteria
- Ticket mappings
- Dependency ticket IDs

## Scope Rules

- A TDD must not redefine API signatures or create unapproved architecture decisions.
- Exact operation signatures come from the approved contract artifact.
- Architecture defines component boundaries and integration constraints.
- Ticket scope must be limited to the approved TDD.
- Every TDD maps to one or more `TICKET-NNN` IDs in `ticket-index.yaml`.
- Every mapped ticket references the TDD artifact and TDD ID.
