# Backend Architecture

- Requirement ID: requirement-005
- Architecture Version: architecture-v2
- Status: approved
- Contract details are defined only in `api-contract-impact.yaml`.

## Service and Data Ownership

`gx-api-account` owns code, account, beneficiary and banking customer records. It does not access the identity database. Keycloak remains the source of identity and roles, accessed through the existing server-side identity client. Preserve customer reconciliation, pending-user filtering, role exclusivity, audit behavior, account ownership and frozen-account rules.

## City-Code Registry and Accounts

Add a service-owned city-code entity/table with unique four-uppercase-letter application code, required city and state/union-territory, matching the catalog-seeded owner-approved 20 records. Four-character values are application codes and must not be described as official interbank IFSCs. Admin create/list use cases reject duplicates. For state and Delhi representation, follow the approved Requirement 005 decisions.

Admin account creation accepts the selected CUSTOMER identity and an existing code identifier/code. Backend verifies the customer is enabled, has CUSTOMER role and is not ADMIN/pending; verify the selected code exists. Persist a non-null account-code foreign key. Existing account-creation behavior otherwise remains unchanged.

For legacy accounts, preflight then assign one existing code randomly per account and persist the assignment. Random assignment must be performed once and remain stable on retries. Verify no account is unassigned before enforcing NOT NULL and FK constraints.

## Beneficiary Extension (Owner-Authorized Scope)

All beneficiary operations change to the four-character application code. On create, resolve the supplied account number and code against the same `accounts` row; fail atomically with a sanitized validation/not-found result if no matching pair exists. The database enforces the pair: add a unique key on `(account_number, city_code)` to accounts and a composite foreign key on the same pair in beneficiaries. Preserve unique `(owner_subject_id, account_number)` and ensure a customer can only manage their own beneficiary list. Do not reveal whether another customer owns an account.

Migration: after a restorable backup, preflight all account/beneficiary rows. Add/account-code backfill first. For beneficiaries with a real matching account, replace the legacy code with that account’s assigned code. If rows are orphaned or cannot be unambiguously matched, stop before constraints and require owner-directed remediation; do not delete data. Apply constraints in a later changeset after reconciliation. Test rollback/restore and prevent unintended cascade deletes.

## APIs and Security

Add ADMIN operations for code list/create and customer list/detail. Change account creation to require a code; update account response. Change beneficiary add/view schemas and validation to four-character code and pair integrity. Exact methods, paths, schemas, compatibility and affected repositories are in `api-contract-impact.yaml`.

Use ADMIN-only method authorization and Gateway protection for administration. CUSTOMER-only account/beneficiary access retains subject ownership checks. Keep JWT role mapping, OIDC issuer/audience, correlation IDs and sanitized errors. Identity details may be used internally but raw subject/customer IDs are not returned for UI display. Keep pending-user endpoints, role assignment and My Profile behavior intact.

## Verification

Test code uniqueness and seed idempotency; migration stability on rerun; account and beneficiary FKs; random mapping persistence; matching/mismatching account-code pairs; orphan handling; transaction atomicity; role denial and no side effects; ownership isolation; correlation/error contract; and regression for pending users, role assignment, My Profile, login, existing accounts and beneficiary flows. Dependency/build verification uses the cataloged contract target and approved constraints; no dependency version is inferred here.
