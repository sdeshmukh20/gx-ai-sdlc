# TICKET-021: Validate Cross-Component Banking Integration

- Ticket ID: TICKET-021
- Title: Validate Cross-Component Banking Integration
- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Hierarchy Level: SUBTASK
- Labels: VALIDATION, TEST-DATA
- Primary Label: VALIDATION
- Parent Ticket: TICKET-014
- Epic: TICKET-014
- Repository/Target: gx-api-account, gx-gateway, gx-bank-ui, gx-infra, gx-identity-server, gx-lib-api-account
- Status: CLOSED
- Closure:
  - Authorized By: owner
  - Authorized At: 2026-12-21T11:52:52Z
  - Waiver: Cross-component implementation and validation waived by explicit owner request

## Requirement Traceability

- Requirement IDs: requirement-004
- Architecture decisions: architecture-v1 overview, backend, frontend, infra, and api-contract-impact
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-004/architecture-v1/api-contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`

## Description

Direct Epic verification Subtask for cross-component contract, role, ownership, correlation, configuration, browser, and negative integration evidence across requirement-004 repositories.

## Scope

### In Scope

- Contract/backend/Gateway/frontend/identity/infra compatibility validation.
- Synthetic end-to-end role and ownership scenarios for account and beneficiary operations.
- 400/422/401/403/404/409/500, `X-Request-ID`, frozen/locked, INR, 12-digit, and cross-owner checks.
- Build/contract recompilation and regression evidence for directly dependent repositories.
- Reversible synthetic test setup and cleanup.

### Out of Scope

- Reimplementing component scope already owned by TICKET-015 through TICKET-020.
- Beneficiary edit/delete, external beneficiaries, transfers, payments, or alternate currencies.
- Separate QA Story or separate deployment lifecycle.
- Real identities, credentials, personal data, or production reset.

## API and Contract Details

- Validate all four approved operations and all three reusable components.
- Preserve exact paths, methods, roles, ownership, status mappings, and `X-Request-ID` behavior.

## Implementation Tasks

- [ ] Recompile/validate contract consumers and generated SDK compatibility.
- [ ] Execute synthetic ADMIN account creation and CUSTOMER account/beneficiary flows.
- [ ] Execute wrong-role, cross-owner, lock/freeze, malformed input, conflict, missing, and sanitized-500 checks.
- [ ] Verify role claim reconciliation, banking/identity database isolation, and no host database publication.
- [ ] Record configuration hash, evidence paths, cleanup, and negative/rollback results.

## Prerequisites

- TICKET-015 contract available/build-ready.
- TICKET-016, TICKET-017, TICKET-018, TICKET-019, and TICKET-020 each satisfy their required deployment/evidence gates before Subtask execution.
- Owner-approved runtime activation and synthetic test environment.

## Configuration or Test Data

- Target: cross-repository verification scripts/tests/evidence only.
- Synthetic identities: one ADMIN and three CUSTOMERS.
- Synthetic accounts and beneficiaries; no real personal data.
- Cleanup: reversible records, test users, containers, and evidence retention according to local Docker lifecycle.

## Dependencies

- Blocking ticket IDs:
  - TICKET-015 BLOCKS, required state artifact available
  - TICKET-016 BLOCKS, required state DEPLOYED
  - TICKET-017 BLOCKS, required state DEPLOYED
  - TICKET-018 BLOCKS, required state DEPLOYED
  - TICKET-019 BLOCKS, required state DEPLOYED
  - TICKET-020 BLOCKS, required state DEPLOYED
- Affected/dependent ticket: TICKET-021
- TICKET-014 is the Epic parent, not a runtime dependency.
- Repository cycle: acyclic.

## Acceptance Criteria

- [ ] TICKET-021 is a direct Epic SUBTASK of TICKET-014 and performs validation only.
- [ ] Contract recompilation and all four operations pass or failures are recorded without silent scope changes.
- [ ] Role, ownership, lock/freeze, INR, account format, beneficiary fields, and error/correlation behavior pass.
- [ ] Identity/banking database and Compose isolation pass.
- [ ] Synthetic cleanup and redacted evidence are complete.
- [ ] TDD-008 maps exactly to TICKET-021.

## Verification

- Build/test commands: cross-repository build/test/contract/Playwright/Compose validation commands defined in TDD-008.
- Deployment/health: only after component deployment evidence exists and owner-confirmed runtime activation.
- TDD Endpoint Curl Verification: TDD-008 executable section is authoritative.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-004/TICKET-021-evidence.md`
- Negative and rollback: cross-owner access, wrong-role, stale identity, migration failure, host exposure, contract drift, missing correlation, secret leakage, and component rollback.

## Definition of Done

- [ ] Cross-component validation scope is complete.
- [ ] Contract and negative integration evidence is complete or explicitly blocked.
- [ ] Synthetic test data and runtime cleanup are complete.
- [ ] Traceability and TDD mapping are complete.

## TDD Mapping

- TDD ID: TDD-008
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-004/tdds/TDD-008.md`
