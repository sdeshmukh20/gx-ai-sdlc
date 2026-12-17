# TICKET-005: Implement Public Dashboard Frontend

- Hierarchy level: STORY
- Labels: FE, VALIDATION
- Primary label: FE
- Parent ticket: TICKET-001
- Epic: TICKET-001
- Repository/target: gx-bank-ui
- Status: QA
- QA assignment status: in_progress
- QA specialist: FE_QA
- QA report: `.ai-sdlc/artifacts/qa/requirement-001/TICKET-005-qa-report.md`
- QA defects: `DEF-TICKET-005-QA-001`, `DEF-TICKET-005-QA-002`
- QA defect status: open
- Requirement ID: requirement-001
- Architecture version: architecture-v1
- TDD mapping: TDD-005
- Evidence: `.ai-sdlc/artifacts/development/requirement-001/TICKET-005-evidence.md`

## Scope

Implement the public `/` dashboard in `gx-bank-ui` using React, Vite, and TypeScript. Generate the contract SDK from `com.gx:gx-lib-api-account:1.0.0`, call `getDashboardMessage` through `gx-gateway`, and render the exact API-returned `dashboardMessage` text.

## Out of Scope

- Contract publication in `gx-lib-api-account`.
- Backend implementation in `gx-api-account`.
- Gateway route implementation in `gx-gateway`.
- Compose topology changes in `gx-infra`.
- OIDC login or protected account UI.
- Message persistence or runtime updates.
- Additional ticket or TDD creation in this approval pass.

## Prerequisites

- TICKET-001 and TICKET-002 approved.
- Contract artifact `com.gx:gx-lib-api-account:1.0.0` available.
- TICKET-004 must reach `DEPLOYED` before browser integration testing.
- Node.js `20.11.1`, npm `10.2.4`, React/Vite/TypeScript, Playwright, and OpenAPI Generator CLI `7.14.0` constraints apply.

## Dependencies

- Blocking ticket TICKET-002
  - Relationship: BLOCKS
  - Required state: approved
  - Gate: contract artifact available for SDK generation and compilation
- Blocking ticket TICKET-004
  - Relationship: BLOCKS
  - Required state: DEPLOYED
  - Gate: Gateway route available for browser integration testing
- Dependency cycle: none.

## Implementation Tasks

1. Generate the TypeScript-Axios SDK from the exact `1.0.0` contract artifact.
2. Place API integration in an API/service module; do not duplicate contract models manually.
3. Configure `VITE_GATEWAY_BASE_URL` and call only `gx-gateway`.
4. Implement public loading, success, and unavailable states on `/`.
5. Render exact `dashboardMessage` value `Hello, this is GX Bank` on success.
6. Send `X-Request-ID` with API calls and preserve it in support diagnostics when appropriate.
7. Add component/unit and Playwright browser tests.

## Acceptance Criteria

- Development can compile after TICKET-002 contract publication.
- `/` is anonymously accessible without OIDC login.
- Browser requests use `VITE_GATEWAY_BASE_URL` and never call `gx-api-account` directly.
- Success state renders exact API text `Hello, this is GX Bank`.
- Loading state is visible while pending.
- Unavailable state is explicit for Gateway/backend failure.
- Browser integration testing begins only after TICKET-004 is `DEPLOYED`.
- No token storage, full-response logging, persistence, or runtime update mechanism is introduced.

## Verification Evidence

- Contract SDK generation and build output.
- Unit/component test output.
- Playwright anonymous public-route output.
- Exact API text assertion.
- Loading and unavailable-state assertions.
- Gateway-only request evidence.
- TDD-005 verification section.

## Definition of Done

- TICKET-002 contract gate and TICKET-004 deployment gate are satisfied as specified.
- TDD-005 implementation and verification tasks are complete.
- Public home route is implemented and exact API text is rendered.
- Browser integration evidence is recorded only after Gateway deployment.
- No backend, Gateway, infrastructure, persistence, or OIDC implementation is included.

## Traceability

- Requirement: requirement-001
- Architecture: architecture-v1
- API contract impact: api-contract-impact.yaml
- Parent Epic: TICKET-001
- Contract gate: TICKET-002
- Browser test gate: TICKET-004
- Technical design: TDD-005
