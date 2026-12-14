# Requirement-Specific Architectures

Each approved requirement has a versioned architecture directory:

```text
requirement-NNN/
└── architecture-vN/
    ├── overview.md
    ├── infra.md
    ├── backend.md
    ├── frontend.md
    └── contract-impact.yaml
```

- `overview.md` summarizes the project, traceability, cross-layer integration, risks, and approval.
- `infra.md` is loaded by Infrastructure and Deployment work.
- `backend.md` is loaded by Backend and integration work.
- `frontend.md` is loaded by Frontend work.
- `contract-impact.yaml` is the canonical machine-readable source for new operations, changed operations, shared component impact, compatibility, and affected repositories/endpoints.
- The aggregate active architecture is maintained separately at `../architecture-current.md`.

Approved architecture directories are immutable. Developer agents must load Overview plus their relevant section rather than rewriting architecture documents.
