# TICKET-015: GX Account and Beneficiary API Contract Story

- Ticket ID: TICKET-015
- Title: GX Account and Beneficiary API Contract Story
- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Hierarchy Level: STORY
- Labels: BE_API_SPEC, VALIDATION
- Primary Label: BE_API_SPEC
- Parent Ticket: TICKET-014
- Epic: TICKET-014
- Repository/Target: gx-lib-api-account
- Status: DEPLOYED
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-20T09:25:01Z
  - Is Label: false
- Evidence: .ai-sdlc/artifacts/development/requirement-004/TICKET-015-evidence.md
- Commit: fdf601167d09a4d7198e24fd446d7bdcb692d215
- Pull Request: https://github.com/sdeshmukh20/gx-lib-api-account/pull/2
- Pull Request Number: 2
- Pull Request State: MERGED
- Merge Commit: c617ec2da0716d26fc979b31023466e4e9dda2bd
- Source Branch: story/TICKET-015-gx-account-beneficiary-contract
- Target Epic Branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
- Merge Timestamp: 2026-12-20T11:05:32Z
- Lifecycle: DEV_DONE -> DEPLOYED
- Deployment Confirmation: owner-confirmed contract artifact availability

## Requirement Traceability

- Requirement IDs: requirement-004
- Architecture decisions: architecture-v1 overview and api-contract-impact sections
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-004/architecture-v1/api-contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`, `openapi/gx-api-account.yaml`

## Description

Add the approved account and beneficiary OpenAPI operations and reusable schemas to the `gx-lib-api-account` contract library, publish the contract artifact, and validate additive compatibility for backend and frontend generated consumers.

## Scope

### In Scope

- Add `createAccount`: `POST /api/accounts`, ADMIN role context, selected registered CUSTOMER target.
- Add `getCustomerAccounts`: `GET /api/accounts`, CUSTOMER principal-bound account view.
- Add `addBeneficiary`: `POST /api/beneficiaries`, CUSTOMER principal-bound internal beneficiary add.
- Add `getCustomerBeneficiaries`: `GET /api/beneficiaries`, CUSTOMER principal-bound beneficiary view.
- Add reusable `Account`, `Beneficiary`, and exactly shaped `ErrorResponse` schemas.
- Add exact 400/422/401/403/404/409/500 response mappings and `X-Request-ID` contract behavior.
- Package the OpenAPI resource at `openapi/gx-api-account.yaml` and publish Maven coordinate `com.gx:gx-lib-api-account:1.0.0`.
- Add contract examples and additive compatibility validation.

### Out of Scope

- Backend JPA, Liquibase, security, seed, audit, or controller implementation.
- Gateway routing or frontend UI implementation.
- Beneficiary edit/delete, external beneficiaries, transfers, payments, or alternate currencies.
- Customer ID or account ownership supplied as an unrestricted request field.
- Direct identifier exposure or implementation of out-of-scope operations.
- Branches, commits, PRs, deployment, Docker startup, QA, or release closure before a later development lifecycle approval.

## API and Contract Details

- Operation: `POST /api/accounts` — `createAccount` — ADMIN account creation.
- Operation: `GET /api/accounts` — `getCustomerAccounts` — CUSTOMER owner-bound read.
- Operation: `POST /api/beneficiaries` — `addBeneficiary` — CUSTOMER owner-bound add.
- Operation: `GET /api/beneficiaries` — `getCustomerBeneficiaries` — CUSTOMER owner-bound read.
- Shared components:
  - `Account`: `accountNumber`, `currency`, `balance`, `status`, `customerSubjectId`.
  - `Beneficiary`: `beneficiaryName`, `accountHolderName`, `accountNumber`, `ifsc`, `nickname`.
  - `ErrorResponse`: `code`, `message`, optional `field`, required `requestId`.
- Compatibility: backward-compatible minor or patch contract extension.

## Implementation Tasks

- [ ] Add the four operation definitions and exact operation IDs to the approved OpenAPI source.
- [ ] Add reusable component schemas and operation-specific request/response schemas through `$ref`.
- [ ] Add examples for public operations and reusable/error responses.
- [ ] Add stable 400/422/401/403/404/409/500 response mappings and `X-Request-ID` documentation.
- [ ] Configure Maven packaging so the stable resource is included in `com.gx:gx-lib-api-account:1.0.0`.
- [ ] Add OpenAPI syntax, Maven package, generated Java, and additive compatibility validation.

## Prerequisites

- TICKET-014 and TDD-001 are explicitly approved.
- TICKET-015 is explicitly approved before implementation.
- Architecture-v1 and api-contract-impact YAML remain the operation authority.
- Contract repository `gx-lib-api-account` is on `main` and clean before development.
- Exact approved contract version `1.0.0` and OpenAPI resource path are used.

## Configuration or Test Data

- Target: `gx-lib-api-account` OpenAPI resource, Maven build configuration, examples, and contract tests.
- Contract coordinate: `com.gx:gx-lib-api-account:1.0.0`.
- Contract resource: `openapi/gx-api-account.yaml`.
- Authentication/context: synthetic operation authorization metadata only; no real tokens or credentials.
- Seed data: synthetic account and beneficiary examples only.
- Cleanup/reset: no runtime data or persistent environment state.
- Secret rules: no Maven credentials or personal data in source control.

## Dependencies

- Blocking ticket IDs: none. TICKET-015 is the first implementation-facing child and has no implementation dependency.
- TICKET-014 is the hierarchy parent and Epic, not a runtime implementation dependency.
- Enables:
  - gx-api-account backend Story implementation and contract compilation.
  - gx-gateway contract-aware route validation.
  - gx-bank-ui generated SDK integration.
- Required lifecycle state for dependent tickets: approved contract artifact is available under `com.gx:gx-lib-api-account:1.0.0` or a later immutable approved coordinate.
- Repository dependency cycle check: acyclic.

## Acceptance Criteria

- [ ] TICKET-015 is a direct STORY child of TICKET-014 and targets only `gx-lib-api-account`.
- [ ] All four exact operation IDs, methods, and paths exist and no edit/delete, transfer, or external-beneficiary operation is added.
- [ ] `Account`, `Beneficiary`, and `ErrorResponse` fields exactly match architecture-v1; `ErrorResponse.field` is optional and `requestId` is required.
- [ ] 400/422/401/403/404/409/500 mappings and `X-Request-ID` behavior are defined consistently.
- [ ] `com.gx:gx-lib-api-account:1.0.0` packages `openapi/gx-api-account.yaml` successfully with Maven.
- [ ] OpenAPI validation and generated Java consumer compilation pass or are explicitly blocked with evidence.
- [ ] TDD-002 maps exactly to TICKET-015.

## Verification

- Build command: `mvn clean install` in `gx-lib-api-account` after approval.
- Test command: Maven/OpenAPI syntax, contract, packaging, and generated Java compatibility tests.
- Deployment/health command: Maven artifact availability is the contract deployment gate; no application runtime is activated.
- TDD Endpoint Curl Verification: TDD-002 applicability is no; this Story defines contract operations but does not implement or run HTTP endpoints.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-004/TICKET-015-evidence.md`
- Negative and rollback cases: invalid OpenAPI, breaking schema change, missing operation/component, generated consumer failure, missing resource packaging, credential exposure, and contract version substitution.

## Definition of Done

- [ ] The four operations and three reusable schemas are complete and traceable.
- [ ] OpenAPI syntax and Maven packaging pass.
- [ ] Additive compatibility is verified for directly dependent repositories.
- [ ] Contract artifact is build-ready or locally/remote available as an immutable version.
- [ ] No implementation, runtime activation, branch, PR, commit, or QA work occurs outside later approved lifecycle phases.
- [ ] TDD-002 mapping and ticket dependencies are complete.

## TDD Mapping

- TDD ID: TDD-002
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-004/tdds/TDD-002.md`
