# TICKET-004: Configure Public Dashboard Gateway Route

- Hierarchy level: STORY
- Labels: GATEWAY, VALIDATION
- Primary label: GATEWAY
- Parent ticket: TICKET-001
- Epic: TICKET-001
- Repository/target: gx-gateway
- Status: QA_DONE
- Requirement ID: requirement-001
- Architecture version: architecture-v1
- TDD mapping: TDD-004

## Scope

Configure `gx-gateway` to expose the public dashboard operation through an explicit route to `gx-api-account`.

The Story must:

- Route `GET /api/public/dashboard-message` to `gx-api-account`.
- Keep the route anonymous in all environments.
- Use the `gx-api-account` Compose service name as the upstream target.
- Generate or preserve `X-Request-ID` and forward it unchanged.
- Configure Gateway-owned CORS for approved frontend origins and public `GET`/`OPTIONS` methods.
- Keep backend ports internal and avoid direct browser backend access.

## Out of Scope

- OpenAPI contract publication in `gx-lib-api-account`.
- Backend controller or service implementation in `gx-api-account`.
- Frontend SDK or rendering work in `gx-bank-ui`.
- Compose topology implementation in `gx-infra`.
- Protected account routing or runtime message updates.
- Additional ticket or TDD creation in this approval pass.

## Prerequisites

- TICKET-001, TICKET-002, and TICKET-003 approved.
- TICKET-003 backend implementation must reach `DEV_DONE` before Gateway integration work starts.
- Architecture-v1 route and CORS decisions are active.
- Contract operation `getDashboardMessage` is published and backend implementation exists.

## Dependencies

- Blocking ticket: TICKET-003
- Relationship: BLOCKS
- Required TICKET-003 state: DEV_DONE
- Parent Epic: TICKET-001
- Dependency cycle: none.

## Implementation Tasks

1. Add an explicit public route ID for `gx-api-account` dashboard access.
2. Add only `GET /api/public/dashboard-message` as the application route predicate.
3. Target the `gx-api-account` Compose service name.
4. Configure public security so no bearer token or subject claim is required.
5. Configure Gateway-owned CORS for approved frontend origins and `GET`/`OPTIONS`.
6. Generate or preserve `X-Request-ID` at Gateway entry and forward it downstream.
7. Add route, CORS, security, correlation, and upstream-unavailable tests.

## Acceptance Criteria

- Anonymous `GET` through the Gateway reaches `gx-api-account` and returns HTTP `200` with exact text.
- Protected account security rules do not apply to the public dashboard route.
- CORS permits approved frontend origin and public `GET`/`OPTIONS` behavior.
- `X-Request-ID` is returned and forwarded unchanged.
- Backend service port is not exposed directly outside Compose networking.
- Upstream unavailable behavior returns explicit `503` or gateway failure behavior.

## Verification Evidence

- Evidence: `.ai-sdlc/artifacts/development/requirement-001/TICKET-004-evidence.md`
- Docker evidence: `.ai-sdlc/artifacts/development/requirement-001/TICKET-004-Docker-evidence.md`
- QA report: `.ai-sdlc/artifacts/qa/requirement-001/TICKET-004-qa-report.md`
- Gateway route unit/integration test output: 4 tests passed.
- CORS, public anonymous route, request-ID, upstream unavailable, and negative predicate tests passed.
- Live Docker container and image identity passed: `gx-gateway-ticket-004`, `gx-gateway:ticket-004-local`.
- Direct backend and Gateway curl verification passed with HTTP `200` and exact response text.

## QA Result

- Status: QA_DONE
- Final result: PASS
- Completed at: `2026-12-16T20:11:28Z`
- DEF-TICKET-004-QA-001 resolved at: `2026-12-16T20:10:06Z`

## Definition of Done

- TICKET-003 reaches `DEV_DONE`.
- TDD-004 implementation and verification tasks are complete.
- Public route, CORS, security, and correlation behavior are tested.
- Live Docker deployment identity and public route evidence pass.
- No backend, frontend, contract, or Compose implementation is included.

## Traceability

- Requirement: requirement-001
- Architecture: architecture-v1
- API contract impact: api-contract-impact.yaml
- Parent Epic: TICKET-001
- Backend dependency: TICKET-003
- Technical design: TDD-004
