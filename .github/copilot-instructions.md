# AI-SDLC Workspace Instructions

## Workflow Authority

- The application workflow is tracked only in `.ai-sdlc/state/workflow-state.yaml`.
- Framework implementation is tracked only in `.ai-sdlc/state/framework-state.yaml`.
- Workflow configuration is defined in `.ai-sdlc/config/workflow.yaml`.
- Read the applicable state file before starting work.
- Never infer approval from a prior conversation or a general statement.

## Sequential Execution

- Only one SDLC agent may execute at a time.
- Do not automatically invoke or hand off to the next agent.
- Complete only the explicitly selected phase.
- Stop after completion and request owner approval.
- Advance to another phase only after a phase-specific owner approval and explicit instruction.

## Artifact Protection

- Never modify an approved artifact without explicit authorization.
- Never silently change downstream artifacts after reopening an approved phase.
- Mark affected downstream phases as `review_required`.
- Stop and ask for clarification when requirements are missing, ambiguous, or conflicting.
- A blocked or failed phase must not advance.

## State Updates

- Update workflow state after meaningful status changes.
- Keep timestamps in ISO 8601 UTC format.
- Record approvals in `approval_events` only after explicit owner approval.
- Record failures in `failure_events`.
- Record unresolved questions in `clarifications`.

## Framework Development

- Implement agents and templates incrementally.
- Do not implement application code until the Development agent phase is explicitly run.
- Before generating application dependencies, validate compatibility against project constraints.
- Do not silently substitute dependency or platform versions.

## Status Commands

Natural-language requests such as the following are supported:

- `Start requirement phase`
- `Show current workflow status`
- `Approve requirement phase`
- `Run solution architect agent`
- `Show pending approvals`
- `Resume current phase`

## Project Constraints

- Backend: Java 21.0.8, Spring Boot 3.5.x, Spring Cloud 2025.0.1, Spring Cloud Gateway, Maven 3.8.8, MySQL 8.0.44, Keycloak 26.0.5, OIDC bearer authentication.
- Frontend: TypeScript, Node.js 20.11.1, npm 10.2.4, React, Vite, Playwright, OIDC Authorization Code Flow with PKCE.
- Infrastructure: Docker Engine 29.1.1, Docker CLI 29.1.1, Docker Compose 2.39.2, MySQL, Keycloak, OpenTelemetry, Micrometer, and Grafana.

## Commit Message Requirements

- Every Git commit created for this workspace must use the format:
  `category: relevant normal message`
- Valid 3-character categories are:
  - `frw` — framework development
  - `wfs` — workflow state change
  - `app` — application development
  - `oth` — other
- The commit body must contain exactly one paired Markdown block:

```text
<mymd>
## Summary
- Describe what was completed.

## Next
- Describe the immediate next work or approval required.
</mymd>
```

- Keep the first line concise and use a specific category.
- The Summary section must describe the actual committed changes.
- The Next section must state the next step or owner approval required.
- Do not create separate commit-log files; retain detailed history in the commit body.
- Run `ruby scripts/validate_commit_message.rb` before committing a manually prepared message.
- Run `scripts/install-git-hooks.sh` once after initializing or cloning a Git repository.
- Do not silently bypass validation with `--no-verify`.

## Solution Architecture

- Architecture work may start only after the Requirement phase is explicitly approved.
- Read `.ai-sdlc/config/constraints.yaml` and load only the relevant backend, frontend, and infrastructure constraint skills.
- Use `.github/skills/architecture-versioning/SKILL.md` for requirement-specific architecture versions.
- Store drafts under `.ai-sdlc/artifacts/architecture/requirements/requirement-NNN/architecture-vN/` with `overview.md`, `infra.md`, `backend.md`, and `frontend.md`.
- The Infrastructure, Backend, and Frontend agents load `overview.md` plus their relevant section document.
- Update `.ai-sdlc/artifacts/architecture/architecture-current.md` only after explicit architecture approval and activation instruction.
- Never perform Git branch, tag, merge, commit, or push operations as part of Solution Architecture work.

## Promoted POC Guidelines

- Read `.ai-sdlc/config/guideline-registry.yaml` to resolve shared and repository-specific development guidelines.
- Load `.github/skills/developer-guidelines/SKILL.md` for shared GX repository rules.
- Load only relevant repository guideline skills for the component being designed or implemented.
- Load `.ai-sdlc/artifacts/poc/poc-findings.md` as approved POC evidence, not as a substitute for approved architecture.
- Java 21.0.8 remains the implementation runtime; Java 17 and POC Docker images are POC-only.
- Prometheus, Grafana, Tempo, and OTLP container configuration remain blocked until explicitly approved after infrastructure resolution.
