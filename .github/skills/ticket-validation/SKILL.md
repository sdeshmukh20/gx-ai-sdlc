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
- Hierarchy level and labels
- Parent ticket or Epic
- Repository or target
- Status
- Ticket-level Requirement ID and Architecture Version
- TDD mapping
- Scope and exclusions
- Acceptance criteria
- Prerequisites
- Dependencies
- Implementation tasks
- Verification evidence
- Definition of Done
- Ticket-level requirement and architecture traceability
- Valid parent: Epic for a direct Epic Subtask, or Story for a Story Subtask

## Acceptance Criteria

Acceptance criteria must be observable and measurable. Include:

- Exact contract/operation behavior when applicable
- Configuration or data setup
- Execution sequence
- Expected status, response, health, or build result
- Negative and rollback behavior
- Evidence or artifact location

## Special Ticket Labels

### CONFIG

Specify target file/service, environment variables, secret handling, startup behavior, and validation command.

### TEST-DATA

Specify setup APIs, authentication prerequisites, context variables, isolation, cleanup/reset, and prohibited real secrets or personal data.

### DOCUMENTATION

Specify target document, source evidence, review criteria, and publication location.

### IDENTITY

Specify custom Keycloak image, realm JSON, Tailwind build, login/registration/logout scope, PKCE, MySQL persistence, and browser verification. Never commit realm secrets or credentials.

## Validation Failure

- Stop ticket completion when required fields, dependencies, TDD mapping completeness, or traceability are missing.
- Validate mapping and sequencing against `ticket_agent_scope.tdd_policy` in `.ai-sdlc/config/workflow.yaml`.

## TDD Endpoint Curl Verification

- A TDD that defines or changes an HTTP endpoint must contain `## Endpoint Curl Verification` with executable ordered `curl` steps.
- The script applicability must match the TDD scope: `yes` for endpoint work, `no` when no HTTP endpoint is in scope.
- The TDD must specify the dynamically required setup and target endpoint steps, plus state transfer and expected status/response assertions according to `tdd-planning`.
- Tickets must reference the mapped TDD section in Verification; do not duplicate the full endpoint script in every ticket.
