# AI-SDLC Workspace Instructions

## Workflow Authority

- Repository scope is centralized in `.ai-sdlc/config/workflow.yaml` under `repository_scope`.
- All SDLC agents must read and enforce `repository_scope` before processing a repository or creating an application artifact.
- Excluded repositories may be operated only for direct owner-requested framework or workspace maintenance outside the application SDLC scope.
- No agent may create application branches, dependencies, tickets, or code changes in excluded repositories.
- The application workflow is tracked only in `.ai-sdlc/state/workflow-state.yaml`.
- Framework implementation is tracked only in `.ai-sdlc/state/framework-state.yaml`.
- Workflow configuration is defined in `.ai-sdlc/config/workflow.yaml`.
- Read the applicable state file before starting work.
- Never infer approval from a prior conversation or a general statement.

## Agent Artifact Scope

- `.ai-sdlc/config/workflow.yaml` centrally defines mutation allowlists and read-only boundaries for agents.
- The Ticket Agent may mutate only `ticket_agent_scope.allowed_mutations`; everything else is read-only unless a phase-specific owner approval explicitly expands the scope.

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

- `.ai-sdlc/config/constraints.yaml` is the centralized, approved, single source of truth for runtime, framework, database, identity, Docker, tool, and package-manager constraints.
- All SDLC agents must enforce the catalog's `authority.enforcement` and `authority.artifact_validation` policies.
- Do not copy versions into requirement drafts, agent instructions, guidelines, architecture artifacts, tickets, or implementation files.
- Never use test fixtures, prior architecture, current working-tree source, POC files, chat context, or general defaults as version evidence.
- For an existing application contract artifact only, read-only Git history may provide candidate evidence of a previously declared or tagged artifact version. Follow the catalog's `authority.contract_history_evidence` policy; Git evidence is not an approved constraint and must not override or change the catalog without explicit owner approval.
- Git history is not version evidence for runtime, framework, database, identity, Docker, tool, or package-manager constraints.
- Use exact values only; never infer, normalize, widen, upgrade, downgrade, or silently substitute versions.
- Stop and record a blocking clarification or failure event for any catalog conflict. Do not create or approve a conflicting downstream artifact.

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
- Read `.ai-sdlc/config/constraints.yaml` and load only the relevant constraint skills.
- Use `.github/skills/architecture-versioning/SKILL.md` for architecture layout and versioning.
- Resolve architecture artifact paths and agent loading from `.ai-sdlc/config/guideline-registry.yaml` and workflow state.
- Update `.ai-sdlc/artifacts/architecture/architecture-current.md` only after explicit architecture approval and activation instruction.
- Never perform Git branch, tag, merge, commit, or push operations as part of Solution Architecture work.

## Guidance Authority

- Read `.ai-sdlc/config/guideline-registry.yaml` to resolve shared and repository-specific development guidelines.
- Load `.github/skills/developer-guidelines/SKILL.md` for shared GX repository rules.
- Load only relevant repository guideline skills for the component being implemented.
- Runtime and Docker image values are loaded only from `.ai-sdlc/config/constraints.yaml`.

## Repository Paths and Exclusions

- Repository paths and source/exclusion classification are centralized in `.ai-sdlc/config/repository-registry.yaml`; `.ai-sdlc/config/workflow.yaml` is the workflow authority that points to it.

## Central Local Runtime Testing — `GX-LRT-001`

- `.ai-sdlc/config/development.yaml`, `.ai-sdlc/config/local-runtime.yaml`, and `.ai-sdlc/state/local-runtime-state.yaml` are the runtime authorities.
- During `IN_PROGRESS`, direct build, unit, component, and configuration testing may run locally for rapid iteration.
- The Docker Agent must not automatically deploy or start the under-development image or service.
- Docker integration verification and official post-merge local deployment use `scripts/local-docker-runtime.mjs` through the Local Docker Agent.
- Service-scoped operations use `--service <compose-service>`; dependencies are never started automatically.
- Runtime lifecycle operations do not change Ticket, PR, QA, or deployment lifecycle status.
- Do not use ad-hoc `docker run`, ad-hoc Docker Compose startup, or ad-hoc application processes for centralized Docker integration or official deployment.
