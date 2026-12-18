# TICKET-006: Deploy GX Dashboard Stack Locally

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
- TDD mapping: TDD-006

## Scope

Build and orchestrate the local GX dashboard stack in Docker Compose: frontend, Gateway, backend, and only required supporting infrastructure.

The infrastructure work must:

- Publish only frontend and Gateway host ports.
- Keep `gx-api-account` on the internal application network.
- Use Compose service names for container-to-container routing.
- Define health checks and health-based startup ordering.
- Provide the public dashboard path through Gateway and frontend.
- Preserve `X-Request-ID` correlation across browser, Gateway, and backend.
- Use approved Docker and Java constraint values.

## Out of Scope

- Contract publication in `gx-lib-api-account`.
- Backend business implementation.
- Gateway route business implementation.
- Frontend component implementation.
- Message database persistence or runtime administration.
- QA planning or release artifacts.
- Additional ticket or TDD creation in this approval pass.

## Prerequisites

- TICKET-002 approved with contract artifact available.
- TICKET-003 at `DEV_DONE`.
- TICKET-004 at `DEV_DONE`.
- TICKET-005 at `DEV_DONE`.
- Docker context `colima`, Docker Engine `27.4.0`, Docker CLI `29.1.1`, Docker Compose `2.39.2`, and Java base image `pocimg-base-java:17-jre-curl` constraints apply.

## Dependencies

- TICKET-002: approved and contract artifact available.
- TICKET-003: DEV_DONE.
- TICKET-004: DEV_DONE.
- TICKET-005: DEV_DONE.
- Dependency cycle: none.

## Implementation Tasks

1. Configure Compose services for `gx-bank-ui`, `gx-gateway`, and `gx-api-account`.
2. Publish only frontend and Gateway host ports.
3. Use an isolated application network and Compose service-name routing.
4. Add health checks and health-based startup dependencies.
5. Configure frontend `VITE_GATEWAY_BASE_URL` and Gateway upstream target.
6. Define observability configuration only within approved scope.
7. Add `.env.example` for non-secret environment settings; commit no secrets.
8. Validate the complete public dashboard flow and cleanup containers afterward.

## Acceptance Criteria

- Compose starts frontend, Gateway, and backend with healthy declared services.
- Backend port is not published to the host.
- Browser opens `/` without authentication.
- Browser request reaches `/api/public/dashboard-message` through Gateway and receives exact text.
- `X-Request-ID` remains available across browser, Gateway, and backend evidence.
- Frontend and Gateway host ports are available only after required dependencies are healthy.
- No dashboard database table or runtime update mechanism is introduced.
- Cleanup leaves no required Compose resources running unless owner workflow requires evidence.

## Verification Evidence

- Compose configuration/build output.
- Container health and startup evidence.
- Network/port listing showing backend isolation.
- Public browser or curl verification for exact response text.
- Frontend, Gateway, and backend health evidence.
- X-Request-ID propagation evidence where enabled.
- Cleanup evidence.
- TDD-006 verification section.

## Definition of Done

- Required component tickets reach their declared states.
- TDD-006 implementation and verification tasks are complete.
- Compose stack is reproducible and the public dashboard flow succeeds locally.
- Secrets and private values are absent from source control.
- No application business implementation is included in `gx-infra`.

## Traceability

- Requirement: requirement-001
- Architecture: architecture-v1
- Component architecture: infra.md
- API contract impact: api-contract-impact.yaml
- Parent Epic: TICKET-001
- Technical design: TDD-006
