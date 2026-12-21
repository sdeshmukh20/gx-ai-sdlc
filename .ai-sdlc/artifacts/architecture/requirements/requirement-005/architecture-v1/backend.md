# Backend Architecture

- Requirement ID: requirement-005
- Architecture Version: architecture-v1
- Status: draft
- Canonical API operations, shared schema consumers, versions and compatibility: `api-contract-impact.yaml`.

## Service and Data Ownership

The existing account service owns the banking database, city-code registry, account data and beneficiary data. Do not query or write the identity database directly. Identity information and CUSTOMER role eligibility are obtained from the existing identity integration; preserve pending-user and profile workflows. List all eligible non-pending CUSTOMER identities, including customers not yet reconciled into the banking database; exclude ADMIN and unassigned identities. Subject IDs may be used internally for routing and authorization but must not be rendered in the browser UI.

A code record contains a unique four-uppercase-letter application code, city and state/union-territory. Prepopulate the 20 explicitly approved pairs in the requirement, and allow admins to add and list records. Do not silently normalize duplicate values; enforce uniqueness and reject conflicts. These codes are not real interbank IFSCs.

Account creation accepts an existing code together with the selected customer. The code foreign key is non-null and enforced by the database. Existing account-creation rules remain unchanged otherwise. Preserve existing account ownership and freeze checks, identity reconciliation, audit and role exclusivity.

## Owner-Directed Additional Beneficiary Scope

Q-012 and Q-013 explicitly extend this architecture beyond the approved requirement without reopening it. Q-017 directs use of the four-letter IFSC everywhere, including existing beneficiary APIs; the prior eleven-character format is not retained as a parallel business API behavior. Beneficiary entry accepts the four-letter code, validates that the account number and code match the same local account, and rejects missing/mismatched pairs without creating a row. Enforce the combination with a composite beneficiary foreign key to an indexed unique `(account_number, ifsc)` target in accounts. Preserve the existing owner/account uniqueness constraint and customer ownership restrictions; do not expose another customer's data in error responses.

## Migration and Integrity

The owner reported deleting account and beneficiary rows in the local environment on 2026-12-21. This report has not been independently verified and is not evidence that any other environment is empty. Preflight and safe migration remain required for every deployment; do not delete data as part of the migration without separate authorization.

1. Take a verified restorable backup and preflight existing accounts and beneficiaries; do not remove or alter data on preflight failure.
2. Add and seed the city-code table idempotently; include a required city and state/union-territory for each approved city. Apply uniqueness and validate that the seed set exists before account assignment.
3. Add a nullable account reference temporarily. Assign one existing code randomly per unmapped account as directed by the owner; persist each assignment once so retries do not reshuffle completed accounts. Verify every account has a valid mapping before making the column non-null and adding the code foreign key.
4. Identify beneficiary rows whose target account is missing; stop migration before applying constraints and require owner-directed remediation. For rows with a valid target, derive the new four-letter beneficiary code from that target account's persisted mapping, rather than independently assigning another value. Keep recovery/backup evidence for the old value; never delete invalid rows silently.
5. Verify pair integrity, create the account composite unique key and beneficiary composite foreign key, and enforce non-null code. Use resumable, audited migrations and a tested backup-based rollback plan that accounts for new writes and breaking API changes. Validate no accidental cascade deletion.

## Security and Integration

Use authenticated bearer access and backend `@PreAuthorize` boundaries for ADMIN or CUSTOMER as appropriate, with correct JWT authority mapping and method-security proxies per backend guidelines. Apply mutually exclusive role policy and object-level checks separately. Gateway remains a second boundary; validate request ID propagation, sanitized errors and no PII or secrets in logs. Source Keycloak credentials only through approved secret references; never default production credentials or log them. Direct identity administration remains server-side.

## Validation and Handoff

Tests must cover four-letter format across account and beneficiary requests, responses, persistence and validation; rejection of legacy eleven-character beneficiary input after cutover; city/state including Delhi; duplicate codes; seed idempotency; random backfill persistence; non-null and foreign-key enforcement; matched/mismatched/missing account pairs; legacy orphans; rollback; concurrent duplicate/race paths; no writes on failure; ADMIN/CUSTOMER/anonymous access; and object ownership. Regression-test pending-user list/detail, role assignment and My Profile plus account/beneficiary operations. Contract, backend, Gateway, frontend and dependent compatibility-validation work must be separately planned by the Ticket phase; no ticket is created here.
