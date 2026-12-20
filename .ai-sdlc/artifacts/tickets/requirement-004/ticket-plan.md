# Ticket Plan: requirement-004

- Architecture: architecture-v1
- Sequential approval mode: enabled
- Planning unit: one Ticket per TDD with explicit auto-approval
- TDD policy: exactly one TDD per Ticket; exactly one Ticket per TDD
- Status: approved
- Completed At: 2026-12-20T09:25:01Z

## Approved Hierarchy

- TICKET-014: GX Bank Role-Aware Accounts and Beneficiaries Epic — APPROVED
  - TICKET-015: GX Account and Beneficiary API Contract Story — `gx-lib-api-account` — APPROVED
  - TICKET-016: Provision Banking Database Infrastructure — `gx-infra` — APPROVED
  - TICKET-017: Reconcile Identity Roles and Banking Bootstrap Subjects — `gx-identity-server` — APPROVED
  - TICKET-018: Implement Banking Accounts and Beneficiaries Backend — `gx-api-account` — APPROVED
  - TICKET-019: Configure Banking Gateway Routes and CORS — `gx-gateway` — APPROVED
  - TICKET-020: Implement Role-Aware Banking Frontend — `gx-bank-ui` — APPROVED
  - TICKET-021: Validate Cross-Component Banking Integration — direct Epic SUBTASK — APPROVED

## TDD Mappings

- TDD-001 → TICKET-014
- TDD-002 → TICKET-015
- TDD-003 → TICKET-016
- TDD-004 → TICKET-017
- TDD-005 → TICKET-018
- TDD-006 → TICKET-019
- TDD-007 → TICKET-020
- TDD-008 → TICKET-021

## Dependency Sequence

1. TICKET-015 publishes the immutable contract artifact and enables backend/Gateway/frontend contract consumers.
2. TICKET-016 prepares banking MySQL topology and enables TICKET-018 after DEPLOYED.
3. TICKET-017 reconciles realm roles/stable subject keys and enables TICKET-018/TICKET-019/TICKET-020 after DEPLOYED.
4. TICKET-018 implements the banking backend and may enable Gateway/frontend after DEPLOYED.
5. TICKET-019 configures Gateway routing/CORS/bearer forwarding and enables frontend after DEPLOYED.
6. TICKET-020 implements the frontend after contract, identity, backend and Gateway prerequisites are satisfied.
7. TICKET-021 validates cross-component integration after all component prerequisites are deployed and the contract is available.

## Scope Boundaries

- No beneficiary edit/delete, external beneficiary, transfer, payment or alternate-currency scope.
- No implementation branches, commits, PRs, Docker startup or runtime activation was performed in this planning phase.
- No separate QA Story was created; QA is lifecycle work for each deployed component Story and TICKET-021 remains a direct Epic validation Subtask.

## Validation

- System-wide IDs: highest existing TICKET-013; allocated TICKET-014 through TICKET-021 without collision.
- Hierarchy: one Epic, six implementation Stories, and one direct Epic validation Subtask.
- Dependency graph: acyclic.
- Every created Ticket has exactly one Ticket-specific TDD and approved owner metadata.
