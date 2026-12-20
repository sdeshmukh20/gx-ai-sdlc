# TICKET-017: Reconcile Identity Roles and Banking Bootstrap Subjects

- Ticket ID: TICKET-017
- Title: Reconcile Identity Roles and Banking Bootstrap Subjects
- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Hierarchy Level: STORY
- Labels: IDENTITY, CONFIG, TEST-DATA, VALIDATION
- Primary Label: IDENTITY
- Parent Ticket: TICKET-014
- Epic: TICKET-014
- Repository/Target: gx-identity-server
- Status: DEPLOYED
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-20T09:25:01Z
  - Is Label: false
- Owner Deployment Confirmation:
  - Status: approved
  - Approved By: owner
  - Confirmed At: 2026-12-20T12:18:13Z
  - Scope: gx-identity-server:ticket-017 running and healthy; gxbank issuer discovery successful
- Assignment:
  - Specialist Agent: IDENTITY
  - Epic Branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
  - Story Branch: story/TICKET-017-identity-banking-bootstrap

## Requirement Traceability

- Requirement IDs: requirement-004
- Architecture decisions: architecture-v1 overview, backend, infra, and frontend sections
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-004/architecture-v1/api-contract-impact.yaml`
- Contract artifact and version: none; role/bootstrap reconciliation is identity scope

## Description

Reconcile exactly one mutually exclusive `ADMIN` or `CUSTOMER` realm role and stable customer subject identities for requirement-004 banking seed and authorization behavior, preserving `gxbank`/`gxweb` and PKCE.

## Scope

### In Scope

- Realm role representation ensuring one authoritative role per identity.
- Synthetic ADMIN and three CUSTOMER identities/users for demo/local bootstrap reconciliation.
- Stable Keycloak subject IDs or stable reconciled customer keys; never mutable usernames/display names.
- Public client `gxweb` and PKCE role/claim compatibility; no banking REST APIs.
- Identity reconciliation tests for role transitions, conflicting role rejection, and token claim shape.

### Out of Scope

- Banking JPA, Liquibase, accounts, beneficiaries, or audit implementation.
- Public OpenAPI operations or reusable banking schemas.
- Gateway route implementation, frontend screen implementation, or banking persistence.
- Realm credentials or real personal data in Git.

## API and Contract Details

- Operation ID: not-applicable
- Method: not-applicable
- Path: not-applicable
- Shared component impact: none

## Implementation Tasks

- [ ] Ensure realm `gxbank` exposes exactly one role state (`ADMIN` or `CUSTOMER`) for each synthetic identity.
- [ ] Configure public client `gxweb` role claims without changing the approved PKCE/redirect baseline.
- [ ] Provide stable subject/key reconciliation inputs for backend seed/bootstrap scope.
- [ ] Remove conflicting role assignments atomically where reconciliation is required.
- [ ] Add synthetic test identities and reversible cleanup, never real credentials or personal data.

## Prerequisites

- TICKET-014 and TDD-001 approved.
- TICKET-010/requirement-002 identity runtime remains DEPLOYED or independently available for issuer/JWK verification.
- Exact Keycloak `26.0.5`, Tailwind `3.4.17`, realm `gxbank`, client `gxweb`, and MySQL `8.0.44` constraints remain authoritative.
- `gx-identity-server` on `main` and clean before development.

## Configuration or Test Data

- Target: realm JSON, role mappers, synthetic demo/local reconciliation configuration, and identity tests.
- Authentication: Authorization Code Flow with PKCE; synthetic identities/tokens only.
- Seed: one ADMIN, three CUSTOMER identities/users, stable subject IDs/customer reconciliation keys.
- Cleanup: reversible test-user cleanup; no production reset or credential commit.
- Secrets: no realm secrets, private keys, bearer tokens, passwords, or personal data.

## Dependencies

- Blocking ticket IDs:
  - TICKET-010 relationship BLOCKS, required state DEPLOYED, affected TICKET-017
- Enables:
  - TICKET-018, TICKET-019, TICKET-020
  - Relationship: ENABLES
  - Required lifecycle state: DEPLOYED
- Repository dependency cycle: acyclic.

## Acceptance Criteria

- [ ] TICKET-017 is a direct Story child of TICKET-014 and targets only `gx-identity-server`.
- [ ] Each synthetic identity has exactly one of `ADMIN` or `CUSTOMER`; conflicting roles are prevented or reconciled atomically.
- [ ] Realm/client remains `gxbank`/`gxweb`; PKCE and approved issuer behavior remain unchanged.
- [ ] Stable subject/customer reconciliation keys are available without mutable username/display-name ownership.
- [ ] No banking REST API, JPA, Liquibase, or beneficiary implementation is added.
- [ ] TDD-004 maps exactly to TICKET-017.

## Verification

- Build command: approved identity build, Maven/npm/test commands for `gx-identity-server` after approval.
- Test command: realm JSON validation and synthetic browser/token role-claim tests.
- Deployment/health command: identity deployment and issuer/JWK activation through separate deployment lifecycle.
- TDD Endpoint Curl Verification: not applicable; no new or changed GX account/beneficiary endpoint is in scope.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-004/TICKET-017-evidence.md`
- Negative and rollback: simultaneous roles, stale role claims, username mutation, wrong issuer/client, secret leakage, and reconciliation failure.

## Definition of Done

- [ ] Exactly one role representation is complete.
- [ ] Synthetic identities and stable reconciliation keys are complete.
- [ ] Realm/client/PKCE compatibility passes or is blocked with evidence.
- [ ] No banking business logic is implemented.
- [ ] Traceability and TDD mapping are complete.

## TDD Mapping

- TDD ID: TDD-004
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-004/tdds/TDD-004.md`
