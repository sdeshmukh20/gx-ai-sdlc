# TICKET-007: Prepare Local Docker Prerequisites

- Hierarchy level: STORY
- Labels: INFRA, VALIDATION
- Primary label: INFRA
- Parent ticket: TICKET-001
- Epic: TICKET-001
- Repository/target: gx-infra
- Status: QA_DONE
- QA result: owner waived
- Requirement ID: requirement-001
- Architecture version: architecture-v1
- TDD mapping: TDD-007

## Scope

Prepare the local Docker prerequisite environment needed before `gx-api-account` backend development, verification, or component deployment begins.

The Story must:

- Verify Docker Engine and Docker Compose are running and available.
- Create the dedicated GX application network if it does not exist.
- Start only dependencies declared by TICKET-003 and architecture-v1.
- Leave the backend application container stopped unless TICKET-003 explicitly requests component verification deployment.
- Record Docker, network, dependency, and cleanup evidence.

## Out of Scope

- Full `gx-infra` Compose topology implementation owned by TICKET-006.
- Backend service implementation or Dockerfile changes owned by TICKET-003.
- Gateway, frontend, database provisioning, or observability implementation.
- Publishing application ports outside the declared backend verification scope.
- Creation of additional tickets or TDDs in this approval pass.

## Prerequisites

- Architecture-v1 approved and activated.
- Docker context `colima`, Docker Engine `27.4.0`, Docker CLI `29.1.1`, and Docker Compose `2.39.2` constraints apply.
- TICKET-003 is the first component deployment consumer.
- No MySQL, Keycloak, or observability dependency is required unless TICKET-003 TDD declares it.

## Dependencies

- Blocking dependencies: TICKET-002 only where contract availability is required before TICKET-003 starts.
- TICKET-007 enables TICKET-003.
- Required TICKET-007 state before TICKET-003: DEPLOYED.
- Dependency cycle: none.

## Implementation Tasks

1. Run read-only Docker and Compose availability checks.
2. Create or verify the dedicated application network used for local GX containers.
3. Identify and start only dependencies declared by TICKET-003 and architecture-v1.
4. Verify declared dependencies are healthy or reachable.
5. Leave backend application container absent or stopped until TICKET-003 deployment is requested.
6. Record Docker Engine, Compose, network, dependency, and cleanup evidence.

## Acceptance Criteria

- Docker Engine and Docker Compose commands succeed locally.
- Dedicated application network exists and is reusable by later component deployments.
- Required dependencies for TICKET-003 are started and healthy or reachable.
- No unapproved backend, Gateway, frontend, database, or observability service is started silently.
- No application implementation or full-stack topology is introduced.
- TICKET-007 can reach DEPLOYED with evidence, enabling TICKET-003.

## Verification Evidence

- Docker and Docker Compose version/output evidence.
- Docker network create/list evidence.
- Dependency container health or reachability evidence.
- Cleanup evidence for temporary prerequisite state.
- TDD-007 verification section.

## Definition of Done

- Docker prerequisites are running and reusable by TICKET-003.
- Declared dependencies are healthy or reachable.
- No full-stack Compose topology or application container is introduced.
- TICKET-007 is deployed only after evidence is recorded.
- TICKET-003 remains blocked until TICKET-007 is DEPLOYED.

## Traceability

- Requirement: requirement-001
- Architecture: architecture-v1
- Infra architecture: infra.md
- Enables Ticket: TICKET-003
- Technical design: TDD-007
