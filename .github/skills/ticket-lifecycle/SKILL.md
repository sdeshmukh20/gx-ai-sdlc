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
- PR review and Story PR merge occur while the Ticket remains in `DEV_DONE`.
- A corresponding PR Reviewer may merge the Story PR into the Epic feature branch; specialists may not merge.
- Owner deployment confirmation is required before `DEV_DONE → DEPLOYED`; local build success or PR merge alone is insufficient.
- A Story cannot move directly from `DEV_DONE` to `QA`.
- A Story must reach `DEPLOYED` before QA begins.
- The QA agent can move a deployed Story to `QA` and then from `QA` to `QA_DONE` after evidence is complete.
- Deployment evidence must be recorded before `DEPLOYED`; QA evidence must be recorded before `QA_DONE`.
- Ticket status must be consistent in the ticket artifact and `ticket-index.yaml`.
- `CLOSED` requires inclusion in an approved Release Notes phase or owner-authorized closure event.
- Reopening a closed or approved ticket returns it to the permitted reopening state and records downstream review requirements.
- Never infer status from a prior conversation or an implementation statement.
- Planning statuses and approval sequencing are governed by `.ai-sdlc/config/workflow.yaml`; lifecycle skill rules cover allowed delivery statuses and transitions after approval.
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

Epics are summary/completion records. An Epic closes only after all required child Stories and direct Epic Subtasks are closed.

### Story

- `BACKLOG`
- `IN_PROGRESS`
- `DEV_DONE`
- `DEPLOYED`
- `QA`
- `QA_DONE`
- `CLOSED`

Stories use the full delivery lifecycle because they represent deployable or user-visible work units. The permitted sequence is `BACKLOG → IN_PROGRESS → DEV_DONE → DEPLOYED → QA → QA_DONE → CLOSED`; deployment and QA never skip the intervening status.

### Subtask

- `BACKLOG`
- `IN_PROGRESS`
- `DEV_DONE`
- `CLOSED`

Subtasks represent implementation or preparation units. They close when their scoped work is complete; deployment and QA are tracked by the parent Story or Workflow phases.

## Hierarchy Closure Rules

- An Epic closes only after all required child Stories and direct Epic Subtasks are closed.
- A Subtask can close independently of sibling Subtasks but does not close its parent Story by itself.
- A Story reaches `CLOSED` only after its lifecycle and required child work are complete.

## PR Review and Deployment Gates

- `DEV_DONE` means implementation, build, tests, and Ticket-scoped verification pass.
- `DEV_DONE` does not imply PR merge or deployment.
- A specialist commits and pushes only after owner approval, raises the Story PR only after owner approval, and does not merge it.
- The corresponding PR Reviewer approves and merges the Story PR into the Epic feature branch.
- PR rejection or required changes returns the Story to `IN_PROGRESS`.
- Deployment begins only after the Story PR is merged and `DEPLOYED` evidence is available.
- The owner manually confirms deployment or artifact availability before `DEV_DONE → DEPLOYED`.
- For `BE_API_SPEC`/`gx-lib-api-*`, deployment means the Story PR is merged and the exact Maven coordinate/version is build-ready or locally/remote available.
- For BE, FE, and INFRA Tickets, deployment means the approved component/runtime prerequisite is usable locally and evidence is recorded.
- No new lifecycle status is required for PR review or manual deployment confirmation.
- A Story PR merge requires immediate recording of PR number, merge commit, source branch, target Epic branch, merge timestamp, and merge URL.
- Missing PR merge provenance blocks deployment and dependent Ticket selection.
- `DEV_DONE → DEPLOYED` requires deployed component/binding proof, redacted configuration hash, health/activation verification, cleanup/retention evidence, and explicit owner confirmation.

## Docker Image Deployment Gate

- BE and Gateway Stories must include a repository-root Dockerfile.
- Run Maven package before building the Docker image.
- Use the exact Java base image from `.ai-sdlc/config/constraints.yaml`.
- Docker image build is required before local component deployment confirmation.
- `DEV_DONE` does not imply that Docker image build or deployment passed.

## QA Specialist Mapping

- BE_API_SPEC Story: BE API Spec QA
- BE or GATEWAY Story: BE QA
- FE Story: FE QA
- INFRA Story: INFRA QA
- QA coordinator selects exactly one deployed Story and assigns one specialist.
- QA reports use `.ai-sdlc/artifacts/qa/requirement-NNN/TICKET-NNN-qa-report.md`.
