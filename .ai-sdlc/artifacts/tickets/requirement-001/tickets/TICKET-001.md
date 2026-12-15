# TICKET-001: GX Bank Public Dashboard Contract

- Hierarchy level: EPIC
- Labels: BE_API_SPEC, VALIDATION
- Primary label: BE_API_SPEC
- Parent ticket: None (root Epic)
- Repository/target: gx-lib-api-account
- Status: approved
- Requirement ID: requirement-001
- Architecture version: architecture-v1
- TDD mapping: TDD-001

## Scope

Publish the immutable Maven contract artifact `com.gx:gx-lib-api-account:1.0.0` and define the approved public dashboard operation:

- Operation ID: `getDashboardMessage`
- HTTP method: `GET`
- Path: `/api/public/dashboard-message`
- Authentication: anonymous
- Response status: `200`
- Content type: `application/json`
- Schema: `DashboardMessage`
- Property: `dashboardMessage`
- Exact static value: `Hello, this is GX Bank`

Package `openapi/gx-api-account.yaml` and examples in the Maven JAR, validate the OpenAPI document and Maven coordinates, and provide contract validation evidence for generated Java and TypeScript consumer compatibility.

## Out of Scope

- Implementing `gx-api-account` controller or service behavior.
- Routing or CORS implementation in `gx-gateway`.
- Rendering or browser integration in `gx-bank-ui`.
- Infrastructure/Compose topology changes in `gx-infra`.
- Database schema, runtime message updates, or configuration administration.
- Protected/OIDC behavior for this operation.
- Creation of any additional ticket or TDD in this approval pass.

## Prerequisites

- Architecture `architecture-v1` is approved and activated.
- API contract impact is additive and canonical in `api-contract-impact.yaml`.
- Maven `3.8.8` and OpenAPI Generator Java `7.16.0` constraints apply when contract generation is performed.
- No blocking ticket dependency is required before this Epic.

## Dependencies

- Blocking ticket dependencies: None.
- Relationship: TICKET-001 is the contract source for future contract consumer work.
- Required lifecycle state for future consumers: contract artifact `com.gx:gx-lib-api-account:1.0.0` available and validated.
- Dependency cycle: none.

## Implementation Tasks

1. Create or update the `gx-lib-api-account` OpenAPI contract with exact operation ID `getDashboardMessage`.
2. Define `GET /api/public/dashboard-message` as anonymous and add the `200 application/json` response for reusable schema `DashboardMessage`.
3. Set the `dashboardMessage` property and its static example to exactly `Hello, this is GX Bank`.
4. Package `openapi/gx-api-account.yaml` and examples into the Maven JAR.
5. Publish coordinate `com.gx:gx-lib-api-account:1.0.0` only through the approved Maven repository; do not publish a snapshot.
6. Validate OpenAPI syntax, Maven packaging, Java generated-contract compliance, and TypeScript generated-SDK compatibility using the same `1.0.0` artifact.

## Acceptance Criteria

- The published Maven coordinates resolve exactly as `com.gx:gx-lib-api-account:1.0.0`.
- The JAR contains `openapi/gx-api-account.yaml` and the contract passes OpenAPI validation.
- The contract defines `GET /api/public/dashboard-message`, operation ID `getDashboardMessage`, and anonymous access.
- The `DashboardMessage` schema exposes `dashboardMessage` and specifies exactly `Hello, this is GX Bank` in the contract example/value.
- Java backend generation and TypeScript SDK generation succeed from the same `1.0.0` contract artifact.
- Contract validation reports no unresolved references or DTO/schema drift for this operation.
- No database, runtime update mechanism, credential, or protected authentication requirement is introduced.

## Verification Evidence

- OpenAPI validation/build output.
- Maven package and published artifact coordinates.
- JAR resource listing confirming `openapi/gx-api-account.yaml`.
- Java and TypeScript generation validation output against the same `1.0.0` artifact.
- TDD verification section in `TDD-001`.

## Definition of Done

- The contract implementation and validation tasks in TDD-001 are complete.
- Maven artifact `com.gx:gx-lib-api-account:1.0.0` is published or publish-ready with immutable version semantics.
- The exact operation, path, schema, property, and static text are evidenced by the contract artifact.
- No out-of-scope implementation or repository change is included.
- TICKET-001 mapping to TDD-001 remains one-to-one and consistent in the ticket index.

## Traceability

- Approved requirement: requirement-001.
- Approved architecture: architecture-v1.
- Canonical contract impact: `api-contract-impact.yaml`.
- Compatibility classification: additive.
- One-to-one technical design: TDD-001.
