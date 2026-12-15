---
name: ticket-dependencies
description: "Apply explicit GX ticket dependency rules. Use for blocking dependencies, required lifecycle states, execution order, and dependency-cycle validation."
user-invocable: false
disable-model-invocation: false
---

# Ticket Dependencies

## Dependency Record

Every blocking relationship must include:

- Blocking ticket ID
- Relationship type: `BLOCKS` or `ENABLES`
- Required lifecycle state
- Affected dependent ticket ID

## Dependency Rules

- Dependencies are explicit and machine-readable in `ticket-index.yaml`.
- A ticket cannot enter `IN_PROGRESS` until blocking dependencies satisfy their required state.
- Contract tickets precede backend and frontend implementation tickets when generated code depends on a contract artifact.
- Infrastructure tickets may depend on buildable backend, Gateway, and frontend outputs.
- Test-data tickets depend on an available environment and required authentication/configuration.
- QA execution depends on deployment and implementation evidence.
- For local-environment sequencing and specialist-agent restrictions, read `.ai-sdlc/config/development.yaml`; do not maintain a duplicate copy of those rules here.
- The requirement-specific `ticket-index.yaml` is the dependency authority for ticket planning and agent assignment.
- Repository dependency mappings are authoritative in `.ai-sdlc/config/gx-dependency.yaml`, owned and maintained by the sa-agent.
- The Ticket Agent must create or map recompilation and compatibility validation work for every directly dependent repository.

## Validation

- Reject missing blocking ticket IDs.
- Reject unknown ticket IDs.
- Reject dependency cycles.
- Reject a required state outside the lifecycle catalog.
- Record the dependency in both the ticket and `ticket-index.yaml` when bidirectional traceability is used.
