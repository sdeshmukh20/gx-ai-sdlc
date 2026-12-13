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
            └── frontend.md
```

## Rules

- Create requirement-specific architecture only under `requirements/requirement-NNN/`.
- Place each architecture version in a separate `architecture-vN/` directory.
- Generate four documents for every version:
  - `overview.md`: project summary, traceability, cross-layer integration, risks, and approvals.
  - `infra.md`: Docker, Compose, databases, Keycloak, networking, and observability.
  - `backend.md`: services, APIs, Gateway, OIDC bearer security, and database ownership.
  - `frontend.md`: React/Vite structure, PKCE, Gateway integration, and Playwright testing.
- Never overwrite an approved architecture version.
- Start a new requirement architecture at `architecture-v1/`.
- Increase the version for meaningful architecture corrections or reopening changes.
- Preserve approved versions as immutable directories.
- Update `architecture-current.md` only after explicit architecture approval and activation.
- Record requirement ID, version, overview, infra, backend, frontend, status, approval actor, and approval timestamp in workflow state.
- Git branch management is outside this skill unless the owner explicitly requests it.

## Reopening Procedure

1. Preserve the approved architecture version.
2. Create a new draft version.
3. Set the architecture phase to `reopened`.
4. Mark affected Ticket and downstream phases as `review_required`.
5. Do not silently edit downstream artifacts.
6. Request explicit reapproval of the new architecture version.
