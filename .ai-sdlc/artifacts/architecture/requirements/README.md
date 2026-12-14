# Requirement-Specific Architectures

Each requirement architecture is resolved through:

- `.ai-sdlc/state/workflow-state.yaml` for concrete artifact paths.
- `.ai-sdlc/config/guideline-registry.yaml` for agent loading and artifact roles.
- `.github/skills/architecture-versioning/SKILL.md` for layout and versioning rules.

The active aggregate architecture is maintained at `../architecture-current.md`.

Approved architecture directories are immutable. Agents must resolve only the relevant architecture artifacts instead of maintaining separate file lists.
