# Requirement Specification

- Requirement ID: requirement-003
- Artifact: requirement-003-draft.md
- Original Prompt: requirement-003-original.txt
- Draft Version: 2
- Status: awaiting_approval

## Overview

GX Digital Banking is to receive a reduced real-application MVP for CUSTOMER and ADMIN users. The MVP includes customer and admin web pages backed by real APIs, secure role enforcement, account ownership assignment, customer and account control operations, and account-specific transaction history. The existing mock POC is review-only context and is not a source of real implementation behavior or data.

## Business Goal

Provide a controlled and auditable banking MVP in which customer registration creates an initial bank account, administrators manage subsequent account provisioning and role changes, customers access only their own accounts and transaction history, and customer/account control states are enforced consistently.

## In Scope

- Customer dashboard.
- Customer view of own accounts.
- Customer account-detail view.
- Customer account-specific transaction-history view.
- Admin dashboard.
- Admin account creation and assignment operations.
- Admin customer-role assignment and revoke operations.
- Customer lock and unlock operations.
- Account freeze and unfreeze operations.
- Unique bank-account number assignment.
- Immutable one-customer ownership for each assigned account.
- Administrative audit records for role, account assignment, lock, and freeze operations.
- Real backend REST APIs under the dedicated `gx-api-banking` service.
- Existing Keycloak OIDC Authorization Code Flow with PKCE.
- Mutually exclusive `CUSTOMER` and `ADMIN` roles.
- Traceability to approved requirement-002 identity scope.

## Out of Scope

- Beneficiaries.
- External transfers.
- Customer-initiated self-transfers.
- Dummy funds or synthetic money creation.
- Advanced transaction filters.
- Card management.
- Customer-created accounts.
- Account reassignment or unassignment after assignment.
- Ownership transfer between customers.
- Account closure/removal from ownership as a reassignment mechanism.
- Direct implementation of the mock POC.
- Treating POC UI or POC data as real implementation evidence.
- Currencies other than INR.
- Architecture decisions, tickets, TDD, application code, Docker changes, deployment, or downstream artifacts during this Requirement phase.

## Functional Requirements

| ID     | Requirement                                                                                                             | Priority | Acceptance Criteria                                                                                                                                                                                                                                                                            |
| ------ | ----------------------------------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-001 | The system must provide a CUSTOMER dashboard that displays only banking data authorized for the authenticated customer. | Must     | A CUSTOMER can authenticate and access the customer dashboard; data for another customer is denied or absent.                                                                                                                                                                                  |
| FR-002 | The system must provide CUSTOMER access to the customer's own accounts.                                                 | Must     | A CUSTOMER receives only accounts owned by that customer's identity; an unowned or cross-customer account is rejected.                                                                                                                                                                         |
| FR-003 | The system must provide a CUSTOMER account-detail view.                                                                 | Must     | A CUSTOMER can open only an account owned by that customer and receives approved account details; unauthorized detail access is rejected.                                                                                                                                                      |
| FR-004 | The system must provide account-specific transaction history for an owned account.                                      | Must     | The history endpoint/page returns transactions only for an account owned by the authenticated CUSTOMER and rejects cross-customer access.                                                                                                                                                      |
| FR-005 | The system must provide an ADMIN dashboard.                                                                             | Must     | An authenticated ADMIN can access the admin dashboard and approved management summaries.                                                                                                                                                                                                       |
| FR-006 | Account creation and assignment must be Admin-controlled.                                                               | Must     | Only an ADMIN or an authorized backend registration flow may create an account; customers cannot create accounts or assign accounts to themselves. Creation does not bypass unique-number or ownership rules.                                                                                  |
| FR-007 | Customer registration must automatically create the customer's first account in this demo.                              | Must     | A completed customer registration creates one new account for the registered customer, assigns that account uniquely to that customer, and initializes it with the approved account values.                                                                                                    |
| FR-008 | Subsequent accounts must be Admin-created and separately assigned.                                                      | Must     | When a customer is already registered, an ADMIN creates the additional account as one operation and performs assignment as a separate operation. Customer registration is not repeated and no account is automatically assigned to an existing customer outside an Admin assignment operation. |
| FR-009 | Each assigned account must have exactly one customer owner, and ownership must remain immutable after assignment.       | Must     | An account assigned to a customer cannot be assigned to another customer, removed from the owner, or unassigned. A customer may own multiple accounts and all customer account queries reflect that unique ownership.                                                                          |
| FR-010 | Every account must receive a unique account number when it is created or provisioned.                                   | Must     | No two accounts may have the same account number; the registration or Admin provisioning flow rejects creation if a unique number cannot be assigned.                                                                                                                                          |
| FR-011 | New accounts must be INR accounts with an initial balance of 10000 INR and active status.                               | Must     | The newly created account records currency INR, opening balance 10000 INR, and active status unless a later separate control operation changes freeze state.                                                                                                                                   |
| FR-012 | Customer lock must prevent login and all customer APIs.                                                                 | Must     | A locked CUSTOMER cannot authenticate for CUSTOMER access and, if an already issued session or token is subsequently used, no customer API is allowed. Admin management APIs remain governed by ADMIN authorization.                                                                           |
| FR-013 | Account freeze must prevent all account activity.                                                                       | Must     | A frozen account cannot be read by customer APIs, used for transactions or balance activity, or otherwise changed through account activity; freeze/unfreeze is controlled by an ADMIN.                                                                                                         |
| FR-014 | The system must provide mutually exclusive CUSTOMER and ADMIN roles.                                                    | Must     | One identity can hold only one of CUSTOMER or ADMIN at a time. An Admin role operation atomically assigns the selected role and removes the conflicting role.                                                                                                                                  |
| FR-015 | The system must provide Admin role assignment and revoke operations.                                                    | Must     | An authenticated ADMIN may assign the CUSTOMER or ADMIN role or revoke an applicable role while preserving exactly one mutually exclusive role state. Role changes reject unauthorized callers and are audited.                                                                                |
| FR-016 | The system must provide customer lock/unlock operations.                                                                | Must     | An AUTHORIZED ADMIN can persist a lock or unlock state, and lock/unlock rejects unauthorized callers.                                                                                                                                                                                          |
| FR-017 | The system must provide account freeze/unfreeze operations.                                                             | Must     | An AUTHORIZED ADMIN can persist a freeze or unfreeze state, and freeze/unfreeze rejects unauthorized callers.                                                                                                                                                                                  |
| FR-018 | Administrative role and account operations must be auditable.                                                           | Must     | Assignment, role, lock, and freeze records include actor, target, action, reason, and timestamp fields.                                                                                                                                                                                        |
| FR-019 | API ownership must be enforced by the dedicated `gx-api-banking` banking service.                                       | Must     | Customer APIs use authenticated identity-to-owner authorization; admin APIs require the ADMIN role; direct identifier manipulation cannot expose another customer's data.                                                                                                                      |

## Non-Functional Requirements

| ID      | Requirement                                                                                | Priority | Acceptance Criteria                                                                                                           |
| ------- | ------------------------------------------------------------------------------------------ | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| NFR-001 | Authentication must preserve the existing Keycloak OIDC Authorization Code Flow with PKCE. | Must     | Browser authentication continues to use the existing PKCE flow and bearer-token validation.                                   |
| NFR-002 | CUSTOMER and ADMIN roles must be mutually exclusive.                                       | Must     | An identity must not receive or retain both roles simultaneously, and a role transition is atomic.                            |
| NFR-003 | Customer-facing APIs must enforce object-level authorization.                              | Must     | Every own-account and transaction query verifies the authenticated principal owns the requested account.                      |
| NFR-004 | Administrative operations must fail safely and provide sanitized errors.                   | Must     | Unauthorized, invalid, conflicting, or repeated state operations do not expose other customer data or internal stack details. |
| NFR-005 | The MVP must use real persisted application data and real REST APIs.                       | Must     | POC UI/screens/data are not accepted as implementation evidence; review requires backend persistence and API behavior.        |
| NFR-006 | Administrative state changes must be auditable and traceable.                              | Must     | Audit records preserve actor, target, action, reason, and timestamp for assignment, role, lock, and freeze operations.        |

## Actors and Roles

- Anonymous visitor: no customer or admin banking access.
- CUSTOMER: authenticated customer with access only to their own accounts and account-specific transaction history.
- ADMIN: authenticated administrator who creates and assigns accounts, manages customer roles, and locks/unlocks customers or freezes/unfreezes accounts.
- Keycloak: identity and OIDC bearer-token authority from approved requirement-002 scope.
- `gx-api-banking`: dedicated authoritative backend service for banking APIs, customer/account authorization, account state, and audit operations.
- Owner: approves this requirement draft and later downstream work only through explicit lifecycle approval.

## User Stories

- As a new CUSTOMER, I can complete registration and receive a first account automatically created with INR 10000 and active status.
- As a CUSTOMER, I can open a dashboard showing only my banking data.
- As a CUSTOMER, I can see only accounts assigned to me.
- As a CUSTOMER, I can view account details for an owned account.
- As a CUSTOMER, I can view transaction history for only an owned account.
- As an ADMIN, I can open an admin dashboard.
- As an ADMIN, I can create an account and separately assign it to a registered customer.
- As an ADMIN, I can assign or revoke the CUSTOMER or ADMIN role while preserving mutually exclusive roles.
- As an ADMIN, I can lock or unlock a customer.
- As an ADMIN, I can freeze or unfreeze an account.

## Assumptions

- Requirement-002 remains the approved traceability baseline for Keycloak registration, login, PKCE, and identity storage.
- Real implementation repositories and API contracts will be resolved during Architecture.
- The mock POC remains review-only and is not source evidence for real API, persistence, or authorization behavior.
- Customer and account identities are represented by stable application identities linked to authenticated Keycloak principals.
- A customer may own multiple accounts.
- An account assignment is unique and permanent for the MVP; reassignment and unassignment are prohibited.
- The registration-created account is the customer's first account and cannot be created or assigned again by a customer.
- Subsequent account creation and assignment for an existing customer are two distinct Admin operations.
- A frozen account is not treated as active for any account activity, even though its persisted status may remain separately recorded.
- Exact account-number formatting is not stated in the owner decisions and remains the only unresolved implementation detail identified by this draft.
- The currency value is explicitly INR; no alternate currency or currency metadata decision is required to finalize this requirement draft.

## Constraints

- No application source or POC modification.
- No architecture, ticket, TDD, Docker, deployment, Git, or downstream-artifact modification.
- Use the exact project constraints catalog for runtime and framework decisions later; this phase does not copy or alter versions.
- Preserve existing Keycloak PKCE behavior and approved identity scope from requirement-002.
- CUSTOMER and ADMIN roles must remain mutually exclusive.
- Account numbers must be unique.
- Account ownership is immutable after assignment.
- Customer lock blocks login and all customer APIs.
- Account freeze blocks all account activity.
- The only supported account currency is INR.
- Exclusions in this draft are binding unless explicitly approved by the owner.

## Dependencies

- Approved requirement-002 identity and authentication scope.
- Existing or later-approved Keycloak realm role configuration.
- `gx-api-banking` must be the dedicated authoritative service for banking APIs.
- A later approved architecture defining repository boundaries, API contracts, persistence, and Gateway routing.
- Exact account-number format if the owner wants a format more specific than uniqueness.

## Open Questions

| ID        | Question                                                                                       | Status     | Resolution                                                 |
| --------- | ---------------------------------------------------------------------------------------------- | ---------- | ---------------------------------------------------------- |
| Q-003-010 | What exact account-number format should the system use, if uniqueness alone is not sufficient? | unresolved | Reserved for owner decision; no format assumption is made. |

No unresolved currency-metadata decision remains: the account currency is required to be `INR`.

## Resolved Clarifications

| ID        | Question                                                                    | Owner Answer                                                                                                                                             | Applied To                                  |
| --------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| C-003-001 | Is a mock POC an implementation authority?                                  | No; it is review-only and must not be confused with real implementation.                                                                                 | MVP scope and acceptance evidence.          |
| C-003-002 | Must existing browser authentication remain PKCE?                           | Yes; preserve the existing Keycloak OIDC Authorization Code Flow with PKCE.                                                                              | Authentication and API authorization scope. |
| C-003-003 | Who may create accounts?                                                    | Only the Admin or an authorized backend registration flow may create accounts. Customers cannot create accounts.                                         | FR-006 and account-provisioning scope.      |
| C-003-004 | How is the first account created and when are subsequent accounts assigned? | Registration creates the first account automatically. If registration is complete, Admin creates and assigns subsequent accounts as separate operations. | FR-007 and FR-008.                          |
| C-003-005 | May a customer own multiple accounts, and may account ownership change?     | A customer may own multiple accounts. Assignment is unique and ownership is immutable; reassignment or removal is prohibited.                            | FR-009 and account assumptions.             |
| C-003-006 | What initial account values apply?                                          | Initial balance is INR 10000, currency is INR, and account status is active.                                                                             | FR-011.                                     |
| C-003-007 | What must a customer lock prevent?                                          | Customer lock prevents login and all customer APIs.                                                                                                      | FR-012 and NFR-003.                         |
| C-003-008 | What must an account freeze prevent?                                        | Freeze prevents all account activity.                                                                                                                    | FR-013.                                     |
| C-003-009 | How are roles assigned?                                                     | An identity has exactly one mutually exclusive role: CUSTOMER or ADMIN.                                                                                  | FR-014 and role transitions.                |
| C-003-010 | Which audit fields are required?                                            | Role/account audits include actor, target, action, reason, and timestamp.                                                                                | FR-018 and NFR-006.                         |
| C-003-011 | Which API service owns banking APIs?                                        | Dedicated `gx-api-banking` owns banking APIs.                                                                                                            | FR-019 and service dependency.              |

## Acceptance Summary

The accepted MVP must provide real backend APIs and pages for customer self-service and admin management. Customer registration automatically creates the customer's first account, subsequent accounts are created and assigned by an Admin as separate operations, customers may own multiple accounts, and account ownership is permanent after assignment. Accounts are unique, start with INR 10000, use INR, and are active; locks prevent login and all customer APIs; freezes prevent all account activity. Roles are mutually exclusive, administrative role/account operations are audited, and `gx-api-banking` is authoritative for banking APIs.

## Approval

- Status: pending owner approval
- Approved by:
- Approved at:
