# TICKET-018: Implement Banking Accounts and Beneficiaries Backend

- Ticket ID: TICKET-018
- Title: Implement Banking Accounts and Beneficiaries Backend
- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Hierarchy Level: STORY
- Labels: BE, VALIDATION
- Primary Label: BE
- Parent Ticket: TICKET-014
- Epic: TICKET-014
- Repository/Target: gx-api-account
- Status: DEPLOYED
- Blocking Reason: cleared; TICKET-015, TICKET-016, and TICKET-017 prerequisites are satisfied
- Assignment:
  - Specialist Agent: BE
  - Epic Branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
  - Story Branch: story/TICKET-018-banking-backend
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-20T09:25:01Z
  - Is Label: false
- Owner Deployment Confirmation:
  - Status: approved
  - Approved By: owner
  - Confirmed At: 2026-12-20T12:46:18Z
  - Scope: gx-api-account ticket-018-local image, gx-api-account-ticket-018 container, health UP/healthy, and public Gateway dashboard response
- Evidence: `.ai-sdlc/artifacts/development/requirement-004/TICKET-018-evidence.md`
- Pull Request: https://github.com/sdeshmukh20/gx-api-account/pull/6
- Pull Request State: MERGED
- Merge Commit: 858dcf89ac1ea4b4f6ec7c4631f0969f18555f84
- Merge Timestamp: 2026-12-20T12:46:18Z
- Deployment Image: gx-api-account:ticket-018-local
- Deployment Container: gx-api-account-ticket-018
- Container Health: UP/healthy
- Public Gateway Dashboard: verified
- Runtime Redacted Configuration Hash: dd48df8166e15ea32578223df4a97b1b3362ac4ee0a7900012459039122167aa

## Requirement Traceability

- Requirement IDs: requirement-004
- Architecture decisions: architecture-v1 overview and backend sections
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-004/architecture-v1/api-contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`

## Description

Implement the role-aware account creation/account view and beneficiary add/view REST behavior, JPA/Liquibase persistence, centralized errors, audit, seed reconciliation, and banking database isolation in `gx-api-account`.

## Scope

### In Scope

- Generated contract controller interfaces for the four approved operations.
- ADMIN account creation for selected existing registered CUSTOMER and registration flow reconciliation.
- CUSTOMER owner-bound account and beneficiary reads; principal-derived ownership only.
- 12-digit unique account numbers, INR 10000 ACTIVE defaults, immutable assignment, freeze/lock enforcement.
- Five-field internal beneficiary add/view, audit, duplicate/conflict checks, and no edit/delete/external/transfer behavior.
- Liquibase changelogs, Hibernate `ddl-auto=validate`, bootstrap YAML, demo/local reconciliation, centralized errors, and `X-Request-ID` correlation.
- JPA repositories, services, account/beneficiary/audit entities, and source-controlled sanitized error catalog.

### Out of Scope

- Contract library changes owned by TICKET-015.
- Realm implementation owned by TICKET-017.
- Banking database topology owned by TICKET-016.
- Gateway implementation owned by TICKET-019.
- Frontend implementation owned by TICKET-020.
- External beneficiary/transfer/payment behavior.

## API and Contract Details

- `createAccount`: POST `/api/accounts`, ADMIN, selected CUSTOMER target.
- `getCustomerAccounts`: GET `/api/accounts`, CUSTOMER, principal-bound.
- `addBeneficiary`: POST `/api/beneficiaries`, CUSTOMER, principal-bound.
- `getCustomerBeneficiaries`: GET `/api/beneficiaries`, CUSTOMER, principal-bound.
- Reusable: `Account`, `Beneficiary`, `ErrorResponse`.

## Implementation Tasks

- [ ] Add generated contract dependencies and implement generated controller interfaces only.
- [ ] Implement role checks, issuer/audience/OIDC subject validation, customer lock, account freeze, and object ownership.
- [ ] Implement account creation/assignment, 12-digit uniqueness, INR, 10000, ACTIVE, audit, and immutable ownership.
- [ ] Implement Liquibase accounts/beneficiaries/audit/seed changelogs and `ddl-auto=validate` startup gate.
- [ ] Implement create-if-absent demo/local YAML bootstrap reconciliation using stable subject/customer keys.
- [ ] Implement beneficiary add/view validation and owner-bound JPA repository access.
- [ ] Implement `BusinessException(ErrorCode)` and `@RestControllerAdvice`, stable ER codes, all status mappings, sanitized 500, and `X-Request-ID`.

## Prerequisites

- TICKET-014 and TICKET-015 approved; contract coordinate `1.0.0` available.
- TICKET-016 DEPLOYED for banking MySQL topology.
- TICKET-017 DEPLOYED for role claims and stable subject reconciliation.
- TICKET-010 identity issuer remains available; exact Java/Spring/Maven/MySQL constraints remain authoritative.
- `gx-api-account` on `main` and clean before development.

## Configuration or Test Data

- Consumer service: `gx-api-account`.
- Banking schema: `gx_banking`; no host publication.
- Environment properties: approved JDBC URL/schema, issuer/client/JWK, demo/local profile, no secret values in Git.
- Seed: one ADMIN, three CUSTOMER identities/users, accounts, and sample internal beneficiaries.
- Accounts: exactly 12 numeric digits, INR, balance 10000, ACTIVE; synthetic only.
- Beneficiary fields: five approved fields; synthetic/internal only.

## Dependencies

- Blocking:
  - TICKET-015 BLOCKS, required lifecycle state DEPLOYED or immutable artifact available
  - TICKET-016 BLOCKS, required lifecycle state DEPLOYED
  - TICKET-017 BLOCKS, required lifecycle state DEPLOYED
- TICKET-014 is hierarchy-only.
- Enables TICKET-019 and TICKET-020 after DEPLOYED.
- Repository cycle: acyclic.

## Acceptance Criteria

- [ ] TICKET-018 is a direct Story child of TICKET-014 and targets only `gx-api-account`.
- [ ] All four operations implement exact contract signatures and role/ownership rules.
- [ ] Account and beneficiary persistence, Liquibase, seed, freeze/lock, audit, errors, and correlation pass tests.
- [ ] Cross-owner, wrong-role, missing/malformed token, alternate currency, edit/delete, external, transfer, and 500 leak cases are denied.
- [ ] No host port or separate database ownership violation is introduced.
- [ ] TDD-005 maps exactly to TICKET-018.

## Verification

- Build command: `mvn clean test package` in `gx-api-account` after approval.
- Test command: JUnit/Spring unit and integration tests, Liquibase migration/rollback, bootstrap, contract, security, ownership, negative, and correlation tests.
- Deployment/health command: Docker build and separate local deployment lifecycle after implementation.
- TDD Endpoint Curl Verification: TDD-005 executable section is authoritative.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-004/TICKET-018-evidence.md`

## Definition of Done

- [ ] Four operations and persistence/policy scope are complete.
- [ ] Maven build/tests pass or are explicitly blocked with evidence.
- [ ] Liquibase migration/bootstrap and no-secret rules pass.
- [ ] Dockerfile/image scope is complete during later implementation lifecycle.
- [ ] Traceability and TDD mapping are complete.

## TDD Mapping

- TDD ID: TDD-005
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-004/tdds/TDD-005.md`
