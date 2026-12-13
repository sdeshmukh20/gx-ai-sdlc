---
name: architecture-versioning
description: 'Version and protect Solution Architecture artifacts. Use for requirement-specific architecture drafts, approved architectures, reopenings, downstream review, and architecture-current updates.'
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
        ├── architecture-v1.md
        ├── architecture-v2.md
        └── architecture-approved.md
```

## Rules

- Create requirement-specific architecture only under `requirements/requirement-NNN/`.
- Never overwrite an approved architecture artifact.
- Start a new requirement architecture at `architecture-v1.md`.
- Increase the version for meaningful architecture corrections or reopening changes.
- Preserve `architecture-approved.md` as an immutable approved version.
- Update `architecture-current.md` only after explicit architecture approval.
- Record requirement ID, version, artifact path, branch, commit, status, approval actor, and approval timestamp in workflow state.
- Git branch management is outside this skill unless the owner explicitly requests it.

## Reopening Procedure

1. Preserve the approved architecture version.
2. Create a new draft version.
3. Set the architecture phase to `reopened`.
4. Mark affected Ticket and downstream phases as `review_required`.
5. Do not silently edit downstream artifacts.
6. Request explicit reapproval of the new architecture version.
