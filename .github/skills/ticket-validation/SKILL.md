---
name: ticket-validation
description: "Validate GX ticket completeness. Use to verify required fields, acceptance criteria, Definition of Done, configuration/test-data scope, evidence, and traceability."
user-invocable: false
disable-model-invocation: false
---

# Ticket Validation

## Required Fields

Every ticket must contain:

- Ticket ID
- Title
- Hierarchical type and technical type
- Parent ticket or Epic
- Repository or target
- Status
- Requirement and architecture traceability
- TDD mapping
- Scope and exclusions
- Acceptance criteria
- Prerequisites
- Dependencies
- Implementation tasks
- Verification evidence
- Definition of Done

## Acceptance Criteria

Acceptance criteria must be observable and measurable. Include:

- Exact contract/operation behavior when applicable
- Configuration or data setup
- Execution sequence
- Expected status, response, health, or build result
- Negative and rollback behavior
- Evidence or artifact location

## Special Ticket Types

### CONFIG

Specify target file/service, environment variables, secret handling, startup behavior, and validation command.

### TEST-DATA

Specify setup APIs, authentication prerequisites, context variables, isolation, cleanup/reset, and prohibited real secrets or personal data.

### DOCUMENTATION

Specify target document, source evidence, review criteria, and publication location.

## Validation Failure

Stop ticket completion when required fields, dependency records, TDD mappings, or traceability are missing.
