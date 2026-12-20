# TICKET-014: GX Bank Role-Aware Accounts and Beneficiaries Epic

- Ticket ID: TICKET-014
- Title: GX Bank Role-Aware Accounts and Beneficiaries Epic
- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Hierarchy Level: EPIC
- Labels: BE, FE, GATEWAY, INFRA, BE_API_SPEC, IDENTITY, VALIDATION
- Primary Label: BE
- Parent Ticket: none
- Epic: TICKET-014
- Repository/Target: gx-api-account
- Status: APPROVED
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-20T09:19:45Z

## Requirement Traceability

- Requirement IDs: requirement-004
- Architecture decisions: architecture-v1 overview, infra, backend, frontend, and api-contract-impact
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-004/architecture-v1/api-contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:<approved-contract-version>`, `openapi/gx-api-account.yaml`

## Description

Establish one Epic boundary for role-aware account creation and account view, internal beneficiary add/view, banking persistence, Gateway routing, frontend role-aware navigation, and identity role reconciliation under requirement-004.

## Scope

### In Scope

- Mutually exclusive `ADMIN` and `CUSTOMER` roles; an Admin is not a customer account owner.
- Contract operations `createAccount`, `getCustomerAccounts`, `addBeneficiary`, and `getCustomerBeneficiaries`.
- Reusable `Account`, `Beneficiary`, and exactly shaped `ErrorResponse` contract components.
- `gx-api-account` JPA/Liquibase/persistence, centralized errors, role and object ownership, account and beneficiary audit, and demo/local seed reconciliation.
- `gx-mysql-banking`/`gx-banking-db` MySQL `8.0.44` infrastructure and separate `gx_banking` schema without host publication.
- `gx-gateway` bearer and route integration, CORS, and `X-Request-ID` propagation.
- `gx-bank-ui` role-aware Dashboard, Accounts, and Beneficiaries screens using generated contract SDKs only through Gateway.
- `gx-identity-server` role claim reconciliation and preserving the realm `gxbank`/client `gxweb` baseline.
- Cross-component contract compatibility, security, negative, and regression validation.

### Out of Scope

- Beneficiary edit or delete.
- External beneficiaries, transfers, payments, or alternate currencies.
- Direct identifier exposure or request-supplied customer ownership.
- Public host ports or runtime activation for `gx-api-account` or the banking database.
- Modifying approved requirement-002 or requirement-003 artifacts.
- Implementation work, application branches, application commits, PRs, Docker startup, deployment, QA, and release closure in this Ticket phase.

## API and Contract Details

- Operation: `POST /api/accounts` — `createAccount` — ADMIN — affected contract/backend/Gateway/frontend repositories.
- Operation: `GET /api/accounts` — `getCustomerAccounts` — CUSTOMER owner-bound — affected contract/backend/Gateway/frontend repositories.
- Operation: `POST /api/beneficiaries` — `addBeneficiary` — CUSTOMER owner-bound — affected contract/backend/Gateway/frontend repositories.
- Operation: `GET /api/beneficiaries` — `getCustomerBeneficiaries` — CUSTOMER owner-bound — affected contract/backend/Gateway/frontend repositories.
- Shared components: additive `Account`; new `Beneficiary`; new `ErrorResponse(code,message,field?,requestId)`.
- Compatibility: backward-compatible minor_or_patch contract extension.
- Error statuses: 400/422, 401, 403, 404, 409, and sanitized 500; every response has `X-Request-ID`.

## Implementation Tasks

- [ ] Allocate and approve later child Stories and direct Epic Subtasks only after this Epic approval.
- [ ] Preserve exactly one TDD per later Ticket and exactly one Ticket per later TDD.
- [ ] Enforce explicit repository dependencies and lifecycle states in child Ticket indexes.
- [ ] Keep `gx-api-account` as banking API/persistence authority and `gx-lib-api-account` as contract authority.
- [ ] Preserve existing identity, Gateway, frontend, infrastructure, and account-policy baselines.

## Prerequisites

- Approved requirement-004 draft and resolved clarifications.
- Active, approved architecture-v1.
- Central constraints catalog approved; exact runtime values remain authoritative.
- System-wide highest existing Ticket verified as TICKET-013; TICKET-014 is allocated without collision.
- Repository dependency cycle check is acyclic.

## Configuration or Test Data

- Target: Epic coordination only; child Tickets own component targets.
- Account data: exactly 12 numeric digits, INR, opening balance 10000, status ACTIVE.
- Beneficiary data: beneficiary name, account holder name, account number, IFSC, nickname; synthetic/internal only.
- Authentication: realm `gxbank`, public client `gxweb`, PKCE, synthetic test identities and tokens only.
- Secrets: no credentials, private keys, bearer tokens, or personal data in Git or Ticket artifacts.
- Cleanup: child implementation Tickets own reversible test and local runtime cleanup evidence.

## Dependencies

- Blocking ticket IDs: none for Epic creation.
- Dependent ticket IDs: allocated only after Epic approval.
- Contract precedes backend and frontend generated/compiled integration.
- Backend precedes usable Gateway route behavior and frontend operations.
- Identity role reconciliation precedes role enforcement and role-aware frontend behavior.
- INFRA banking topology precedes backend deployment readiness but does not activate application containers.
- Repository dependency cycle: acyclic.

## Acceptance Criteria

- TICKET-014 clearly bounds requirement-004 scope and exclusions.
- The Ticket hierarchy uses EPIC with a system-wide stable ID and no reused/lower ID.
- TDD-001 maps exactly to TICKET-014.
- Four additive operations and three shared contract components are represented without duplicate or extra operations.
- Role, ownership, INR, account format/status/balance, beneficiary fields/scope, error, and correlation rules are traceable.
- No child Ticket, branch, PR, commit, implementation, Docker startup, deployment, or QA action is inferred in this approval gate.

## Verification

- Build command: not applicable at Epic planning level.
- Test command: not applicable at Epic planning level.
- Deployment/health command: not applicable at Epic planning level.
- TDD Endpoint Curl Verification: TDD-001 must mark endpoint applicability dynamically once it owns child endpoint scope.
- Evidence location: TDD-001 and later Ticket-specific TDD/evidence paths.
- Negative and rollback: no edit/delete, external beneficiary, transfer, alternate-currency, cross-owner, or implementation scope may be silently added.

## Definition of Done

- [ ] Epic scope and exclusions are complete.
- [ ] Requirement and architecture traceability is complete.
- [ ] Contract impact and repository dependencies are complete.
- [ ] Exactly one TDD-001 mapping exists.
- [ ] No implementation work is falsely assigned to this planning approval.
- [ ] Ticket status and index remain consistent while awaiting owner approval.

## TDD Mapping

- TDD ID: TDD-001
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-004/tdds/TDD-001.md`
