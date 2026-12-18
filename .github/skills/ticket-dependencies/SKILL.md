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

## Infrastructure Prerequisite Rules

- Create an INFRA Story only when the approved architecture or TDD introduces a real Compose, service, database, volume, network, health, secret, or environment-property change.
- Ticket planning must not automatically create a generic INFRA Ticket or reuse a Ticket ID allocated for another requirement.
- Add the configuration contract to the INFRA Story and one Ticket-specific TDD.
- INFRA prerequisite tickets may enable BE or FE implementation only after their required state is satisfied, normally `DEPLOYED` for runtime infrastructure.
- INFRA property binding must not require the dependent application image to exist if the binding is infrastructure-only.
- INFRA must not start or restart application containers merely to activate a property when the application image is not ready.
- If infrastructure verification requires a running application image, split that work into a separate integration ticket after BE or FE `DEV_DONE` or `DEPLOYED`, as appropriate.
- Reject dependency cycles between INFRA, BE, and FE tickets.

## Identity Dependency Rules

- IDENTITY Tickets depend on approved infrastructure prerequisites for MySQL and Keycloak runtime availability.
- FE/BE/Gateway Tickets may depend on a deployed IDENTITY Story for login/PKCE integration.

## Configuration Contract Validation

- Property name, consumer service, type, classification, approved source, required state, and validation rule are mandatory for newly introduced runtime properties.
- Secret properties require a secret reference outside Git; use owner-approved local `.env` or an external secret provider.
- An approved default must be explicit and traceable; it must not be silently invented.

## Validation

- Reject missing blocking ticket IDs.
- Reject unknown ticket IDs.
- Reject dependency cycles.
- Reject a required state outside the lifecycle catalog.
- Reject an INFRA Ticket whose scope is only a property already implemented or application business logic.
- Record the dependency in both the ticket and `ticket-index.yaml` when bidirectional traceability is used.

## Compose and Secret Configuration

- Newly introduced runtime properties must be declared in architecture/TDD and applied manually to `gx-infra` Compose and `.env.example`.
- Secret properties require external secret references and actual secret values remain outside Git.
- BE/FE component QA validates the effective application binding during component deployment.
