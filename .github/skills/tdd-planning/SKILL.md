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

- Requirement ID
- Architecture Version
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
- Executable endpoint curl verification for new or changed HTTP endpoints
- Acceptance criteria
- Ticket mappings
- Dependency ticket IDs

## Scope Rules

- Create TDD scope only for work explicitly required by the approved requirement and activated architecture; follow the centralized scope rule in `ticket-hierarchy`.
- A TDD must not redefine API signatures or create unapproved architecture decisions.
- Exact operation signatures come from the approved contract artifact.
- Architecture defines component boundaries and integration constraints.
- Ticket scope must be limited to the approved TDD.
- Enforce `ticket_agent_scope.tdd_policy` in `.ai-sdlc/config/workflow.yaml` for Ticket-to-TDD mapping and sequencing.

## Endpoint Curl Verification

For every TDD that defines or changes an HTTP endpoint, add an executable `curl` verification section named `## Endpoint Curl Verification`.

- Include only the minimum steps required by the scenario; determine the count dynamically from prerequisites and endpoint dependencies.
- Number and order the steps from setup through the endpoint under test, including authentication and token acquisition when required.
- Pass values produced by earlier steps to later commands (for example, extract a login token and use it as `Authorization: Bearer "$TOKEN"`).
- Use exact approved paths and HTTP methods. Do not invent endpoints or signatures.
- Include required headers and request bodies, with no real secrets or personal data.
- State the expected HTTP status and response assertions for every step that is part of verification.
- Use shell variables and safe extraction (for example, `curl -fsS` plus `jq`) rather than repeating resolved values manually.
- For anonymous/public endpoints, omit login and bearer setup when authentication is not required.
- Use `no` applicability for TDDs with no HTTP endpoint change, rather than emitting placeholder curl commands.
- For changed/new endpoints, cover the target endpoint and only scenario-dependent prerequisite endpoints.
- Keep negative and rollback HTTP checks in the same section when they are part of the TDD acceptance criteria.

Example sequence shape:

```sh
set -euo pipefail

# Step 1: Acquire a scenario prerequisite only when the scenario requires it.
LOGIN_RESPONSE=$(curl -sS -X POST "$BASE_URL/api/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"username":"test-user","password":"test-password"}')
TOKEN=$(printf '%s' "$LOGIN_RESPONSE" | jq -r '.accessToken')

# Step 2: Invoke the endpoint under test using state from Step 1.
RESPONSE=$(curl -sS -w '\n%{http_code}' -X GET "$BASE_URL/api/resource" \
  -H "Authorization: Bearer $TOKEN")
# Assert the final status and approved response fields before completing the test.
```

## Deployment Manifest Planning

- A deployable component or INFRA TDD may declare `<repository>/deployment-manifest.yaml`. If present, use the fixed filename, add `# Ticket: TICKET-NNN`, and prohibit additional deployment manifest files.
- INFRA scope must include infrastructure services/configuration only; no dependent application image build or activation.
- BE, FE, and Gateway scope must include only the owning service image and self-service runtime configuration.
- Secret values are prohibited; the manifest and TDD may reference approved secret IDs only.
