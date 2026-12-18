---
name: architecture-versioning
description: "Version and protect Solution Architecture artifacts. Use for requirement-specific architecture drafts, approved architectures, reopenings, downstream review, and architecture-current updates."
user-invocable: false
disable-model-invocation: false
---

# Architecture Versioning

## Artifact Layout

```text
.ai-sdlc/artifacts/architecture/
├── architecture-current.md
└── requirements/
    └── requirement-NNN/
        └── architecture-vN/
            ├── overview.md
            ├── infra.md
            ├── backend.md
            ├── frontend.md
            └── api-contract-impact.yaml
```

## Rules

- Create requirement-specific architecture only under `requirements/requirement-NNN/`.
- Place each architecture version in a separate `architecture-vN/` directory.
- Generate four documents and one contract impact artifact for every version:
  - `overview.md`: project summary, traceability, cross-layer integration, risks, and approvals.
  - `infra.md`: Docker, Compose, databases, Keycloak, networking, observability, and an explicit service port table.
  - `backend.md`: services, APIs, Gateway, OIDC bearer security, and database ownership.
  - `frontend.md`: React/Vite structure, PKCE, Gateway integration, and Playwright testing.
  - `api-contract-impact.yaml`: canonical machine-readable API contract change analysis. Record no change, new operations, changed operations, shared components, compatibility, and affected repositories/endpoints.
- `api-contract-impact.yaml` is the single source for contract-impact data. Architecture Markdown documents reference it and must not duplicate operation signatures or affected-endpoint lists.
- For every new or changed operation, identify operation ID, method, path, artifact version, affected repositories, compatibility, and required ticket scope.
- For every changed reusable OpenAPI component, identify every operation that consumes it and every out-of-scope endpoint or repository that requires reassessment.
- Never overwrite an approved architecture version.
- Start a new requirement architecture at `architecture-v1/`.
- Increase the version for meaningful architecture corrections or reopening changes.
- Preserve approved versions as immutable directories.
- Update `architecture-current.md` only after explicit architecture approval and activation.

## Reopening Procedure

1. Preserve the approved architecture version.
2. Create a new draft version.
3. Set the architecture phase to `reopened`.
4. Mark affected Ticket and downstream phases as `review_required`.
5. Do not silently edit downstream artifacts.
6. Request explicit reapproval of the new architecture version.

## API Contract Impact Template

- Start `api-contract-impact.yaml` from `.ai-sdlc/templates/architecture/api-contract-impact.yaml`.

## Repository Dependency Rule

- The sa-agent owns `.ai-sdlc/config/gx-dependency.yaml` and the `repository_dependencies` section of contract impact.
- Use definite relationship categories: `contract_owner`, `contract_consumer`, `http_upstream_consumer`, or `validation_only`.
- Put implementation dependencies under `depends_on` and post-change verification under `validates`.
- Infrastructure repositories are `validation_only` unless they directly compile or consume a contract artifact.
- Build the directed graph only from `depends_on` edges; do not include `validates` edges in cycle detection.
- The dependency graph must be acyclic. Record `cycle_check.result: acyclic` in the contract impact and dependency tracker.
- The tracker is the single source of truth for repository dependencies.
- Contract impact must identify direct contract consumers separately from validation-only repositories.

## Repository Source Verification

- The SA agent must reference source code only from applicable GX repositories (`gx-*`) checked out on the `main` branch.
- Before code review, verify the branch and working tree with read-only Git commands.
- A branch mismatch is a blocking condition. Ask the owner to check out `main`; do not switch branches, create branches, merge, or reset repository state.
- A dirty working tree is a blocking condition. Report staged, unstaged, and untracked entries with `git status --porcelain` and ask for owner direction.
- The SA agent must not commit, stash, discard, revert, or make any other decision concerning uncommitted changes.
- Excluded repositories outside application SDLC scope must not be used as application source references unless the owner explicitly requests framework or workspace maintenance.

## Service Port Table Requirement

- The infrastructure service port table must include service name, container port, host port or null, exposure scope, protocol, and approval/source status.
- The Solution Architect must reconcile the table with `.ai-sdlc/config/local-runtime.yaml`; no architecture port may be invented outside an owner-approved architecture or explicit architecture recommendation awaiting approval.
- `constraints.yaml` remains reserved for runtime/framework/database/tool exact versions and fundamental technology rules; requirement-local port assignments belong in architecture and the approved local-runtime profile.
