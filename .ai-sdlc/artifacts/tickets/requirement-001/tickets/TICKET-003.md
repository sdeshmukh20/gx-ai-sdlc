# TICKET-003: Implement Public Dashboard Backend Operation

- Hierarchy level: STORY
- Labels: BE, VALIDATION
- Primary label: BE
- Parent ticket: TICKET-001
- Epic: TICKET-001
- Repository/target: gx-api-account
- Status: DEV_DONE
- Requirement ID: requirement-001
- Architecture version: architecture-v1
- TDD mapping: TDD-003
- Evidence: .ai-sdlc/artifacts/development/requirement-001/TICKET-003-evidence.md

## Scope

Implement the public `getDashboardMessage` REST operation in `gx-api-account` from generated contract interfaces and return the exact static message `Hello, this is GX Bank`.

The implementation must:

- Implement the generated interface for `GET /api/public/dashboard-message`.
- Return `200 application/json` with the `DashboardMessage` response schema.
- Set `dashboardMessage` to exactly `Hello, this is GX Bank`.
- Allow anonymous access in every environment.
- Preserve `X-Request-ID` and structured request correlation metadata.
- Use no database, runtime update mechanism, or configuration administration.

## Out of Scope

- OpenAPI source publication in `gx-lib-api-account`.
- Gateway route or CORS configuration in `gx-gateway`.
- Frontend SDK or rendering work in `gx-bank-ui`.
- Docker Compose topology changes in `gx-infra`.
- Account persistence or cross-service database access.
- Protected/OIDC behavior for this public operation.
- Creation of additional tickets or TDDs in this approval pass.

## Prerequisites

- TICKET-001 and TICKET-002 approved by owner.
- Contract artifact `com.gx:gx-lib-api-account:1.0.0` available and validated.
- Architecture-v1 approved and activated.
- Java `17.0.17` Zulu, Spring Boot `3.5.7`, Spring Cloud `2025.0.1`, Maven `3.8.8`, and OpenAPI Generator Java `7.16.0` constraints apply.
- TICKET-007: Local Docker prerequisites must be DEPLOYED.

## Dependencies

- Blocking ticket: TICKET-002
- Relationship: BLOCKS
- Required TICKET-002 state: approved and contract artifact available
- Parent Epic: TICKET-001
- Dependency cycle: none.
- Blocking ticket: TICKET-007
- Relationship: BLOCKS
- Required TICKET-007 state: DEPLOYED

## Implementation Tasks

1. Configure `gx-api-account` to consume contract coordinate `com.gx:gx-lib-api-account:1.0.0`.
2. Generate API interfaces and DTOs from `openapi/gx-api-account.yaml`; do not commit generated sources.
3. Implement the generated interface only in a controller implementation delegating to a service.
4. Return the immutable static `DashboardMessage` value `Hello, this is GX Bank`.
5. Explicitly permit anonymous access for `GET /api/public/dashboard-message`.
6. Preserve or generate `X-Request-ID` and structured correlation fields.
7. Add unit, controller, contract-compliance, public-route, and negative tests.

## Acceptance Criteria

- The backend uses generated contract types and generated interface methods for the operation.
- Anonymous `GET /api/public/dashboard-message` returns HTTP `200` with `application/json`.
- The response contains `dashboardMessage` exactly equal to `Hello, this is GX Bank`.
- No bearer token or login state is required.
- No database read/write or runtime update mechanism is used.
- `X-Request-ID` is returned and preserved according to backend correlation rules.
- Contract drift, missing generated types, or protected-route inheritance fails validation.

## Verification Evidence

- Maven build and test output.
- Generated contract compliance test output.
- Public anonymous controller/integration test output.
- Exact response body assertion.
- 404 or upstream security negative test evidence where applicable.
- TDD-003 verification section.

## Definition of Done

- TICKET-002 approval and contract artifact availability are recorded.
- TDD-003 implementation and verification tasks are complete.
- The public operation is implemented through generated contract types.
- Anonymous access and exact response text are verified.
- No database, update mechanism, Gateway route, or frontend work is included.

## Traceability

- Requirement: requirement-001
- Architecture: architecture-v1
- API contract impact: api-contract-impact.yaml
- Parent Epic: TICKET-001
- Contract source: TICKET-002
- Technical design: TDD-003
