# TICKET-002: Publish Public Dashboard OpenAPI Contract

- Hierarchy level: STORY
- Labels: BE_API_SPEC, VALIDATION
- Primary label: BE_API_SPEC
- Parent ticket: TICKET-001
- Epic: TICKET-001
- Repository/target: gx-lib-api-account
- Status: QA_DONE
- Requirement ID: requirement-001
- Architecture version: architecture-v1
- TDD mapping: TDD-002
- Evidence: .ai-sdlc/artifacts/development/requirement-001/TICKET-002-evidence.md
- QA Report: .ai-sdlc/artifacts/qa/requirement-001/TICKET-002-qa-report.md
- QA Defect: DEF-TICKET-002-QA-001 (Closed)

## Scope

Implement and publish the additive public dashboard contract in `gx-lib-api-account` using exact Maven coordinates `com.gx:gx-lib-api-account:1.0.0`.

The Story must define:

- Operation ID: `getDashboardMessage`
- HTTP method: `GET`
- Path: `/api/public/dashboard-message`
- Authentication: anonymous
- Response: `200 application/json`
- Schema: `DashboardMessage`
- Property: `dashboardMessage`
- Exact static value: `Hello, this is GX Bank`

## Out of Scope

- Backend service implementation in `gx-api-account`.
- Gateway route or CORS implementation in `gx-gateway`.
- Frontend rendering or SDK integration in `gx-bank-ui`.
- Docker Compose implementation in `gx-infra`.
- Database changes or runtime update mechanisms.
- Creation of additional tickets or TDDs in this approval pass.

## Prerequisites

- TICKET-001 approved by owner.
- Architecture-v1 approved and activated.
- Canonical API contract impact: `api-contract-impact.yaml`.
- Maven `3.8.8`, OpenAPI Generator Java `7.16.0`, OpenAPI Generator CLI `7.14.0`, Node.js `20.11.1`, and npm `10.2.4` constraints apply.

## Dependencies

- Blocking ticket: TICKET-001
- Relationship: ENABLES
- Required TICKET-001 state: approved
- No TICKET-002 dependency cycle.
- Future backend and frontend work may proceed only after contract publication evidence is available.

## Implementation Tasks

1. Create or update `src/main/resources/openapi/gx-api-account.yaml`.
2. Add `getDashboardMessage` as an anonymous additive operation.
3. Define `DashboardMessage` and `dashboardMessage` with exact static text `Hello, this is GX Bank`.
4. Add examples and resolve all reusable OpenAPI components.
5. Validate OpenAPI syntax and resolved references.
6. Package the YAML and examples into the Maven JAR.
7. Publish or make publish-ready the immutable artifact `com.gx:gx-lib-api-account:1.0.0`.
8. Validate Java and TypeScript SDK generation against the same `1.0.0` artifact.

## Acceptance Criteria

- Maven coordinates resolve exactly as `com.gx:gx-lib-api-account:1.0.0`.
- The JAR contains `openapi/gx-api-account.yaml`.
- The operation ID, method, path, anonymous security, response status, schema, property, and text are exact.
- Java generation succeeds and exposes the same operation and `DashboardMessage` property.
- TypeScript SDK generation succeeds from the same artifact.
- No snapshot, unresolved reference, schema drift, credential, database, or runtime update mechanism is introduced.

## Verification Evidence

- Maven build/package output.
- JAR resource listing.
- OpenAPI validation output.
- Java generated-contract comparison.
- TypeScript generated-SDK comparison.
- TDD-002 verification section.

## Definition of Done

- TICKET-001 Epic approval is recorded.
- TDD-002 implementation and validation tasks are complete.
- The immutable `1.0.0` contract artifact is publish-ready or published.
- Contract evidence is recorded and traceable.
- No backend, Gateway, frontend, infrastructure, database, or runtime update work is included.

## Traceability

- Requirement: requirement-001
- Architecture: architecture-v1
- API contract impact: api-contract-impact.yaml
- Parent Epic: TICKET-001
- Technical design: TDD-002
