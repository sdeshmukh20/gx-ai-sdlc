# Requirement Specification

- Requirement ID: requirement-004
- Artifact: requirement-004-draft.md
- Original Prompt: requirement-004-original.txt
- Draft Version: 1
- Status: approved

## Overview

GX Bank is to provide an ADMIN/CUSTOMER role model, customer account visibility, administrator-controlled account creation for users, and beneficiary management for users. The supported bank currency is INR only.

## Business Goal

Enable secure role-based banking operations in which customers can view their own accounts and beneficiaries, while administrators can add accounts for users and the application remains limited to INR.

## In Scope

- Mutually exclusive ADMIN and CUSTOMER role assignment, unless an unresolved clarification changes the role model.
- Admin capability to add a bank account for a user.
- Customer view of authorized accounts.
- Customer ability to add beneficiaries.
- Customer ability to view beneficiaries.
- INR as the only supported account and beneficiary-transfer currency.
- Existing GX identity, API, Gateway, frontend, persistence, and infrastructure constraints.

## Out of Scope

- Architecture decisions, repository boundaries, API contracts, and technology design.
- Ticket creation, TDDs, implementation, Docker changes, deployment, testing, QA, and release notes.
- Transfers or payments unless beneficiary scope is clarified as including transfer capability.
- Beneficiary edit or deletion unless the owner confirms they are part of the MVP.
- Multiple bank currencies or currency conversion.
- Modifying approved requirement-002 or requirement-003 artifacts.

## Functional Requirements

| ID     | Requirement                                                             | Priority | Acceptance Criteria                                                                                                                                                                                                                          |
| ------ | ----------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-001 | A user must be assigned exactly one applicable role: ADMIN or CUSTOMER. | Must     | Role assignment prevents simultaneous conflicting role state unless the owner approves a different role model.                                                                                                                               |
| FR-002 | An ADMIN must be able to add an account for a selected user.            | Must     | An authenticated ADMIN can initiate account creation for an eligible user; customer users cannot create accounts for themselves or others. Account creation scope for existing versus newly registered users remains open for clarification. |
| FR-003 | A CUSTOMER must be able to view accounts authorized to that customer.   | Must     | The customer receives only accounts owned or assigned to the authenticated customer and cannot view another customer's account.                                                                                                              |
| FR-004 | A CUSTOMER must be able to add a beneficiary.                           | Must     | A beneficiary form/API accepts the owner-approved beneficiary fields and persists the beneficiary for the authenticated customer. Exact fields, validation, uniqueness, and internal/external scope remain open.                             |
| FR-005 | A CUSTOMER must be able to view beneficiaries.                          | Must     | The customer can retrieve only beneficiaries owned by that customer; cross-customer beneficiary access is denied.                                                                                                                            |
| FR-006 | The bank must support INR only.                                         | Must     | Accounts and beneficiary/transfer operations expose INR and reject alternate currencies.                                                                                                                                                     |

## Non-Functional Requirements

| ID      | Requirement                                                                       | Priority | Acceptance Criteria                                                                                                          |
| ------- | --------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------- |
| NFR-001 | Existing OIDC bearer authentication and role enforcement must remain secure.      | Must     | Protected account and beneficiary APIs require valid authentication and enforce ADMIN or CUSTOMER authorization.             |
| NFR-002 | Customer account and beneficiary queries must enforce object-level authorization. | Must     | Direct identifier manipulation cannot expose another customer's accounts or beneficiaries.                                   |
| NFR-003 | Beneficiary and administrative operations must provide sanitized failures.        | Must     | Invalid, unauthorized, duplicate, or conflicting operations do not expose internal stack details or unrelated customer data. |

## Actors and Roles

- Anonymous visitor: no account or beneficiary access.
- CUSTOMER: views owned accounts, adds beneficiaries, and views beneficiaries.
- ADMIN: adds accounts for eligible users.
- Keycloak: identity and OIDC bearer-token authority from the existing approved identity scope.
- Owner: provides missing business decisions and approves this requirement draft.

## User Stories

- As an ADMIN, I can add a bank account for a selected user.
- As a CUSTOMER, I can view accounts assigned to me.
- As a CUSTOMER, I can add a beneficiary.
- As a CUSTOMER, I can view my beneficiaries.
- As an owner/operator, I can verify that the bank operates in INR only.

## Assumptions

- Existing requirement-002 authentication and role infrastructure remains the identity baseline.
- Existing requirement-003 approved banking decisions remain preserved unless this requirement explicitly conflicts with or supersedes them.
- Account view is restricted to the authenticated customer's owned or assigned accounts.
- Beneficiaries are customer-owned records.
- The exact beneficiary fields and validation rules are not stated by the owner prompt and require clarification.
- A customer can perform only CUSTOMER operations; an ADMIN may perform ADMIN operations.
- The bank's single supported currency is INR.

## Constraints

- Preserve all exact values in `.ai-sdlc/config/constraints.yaml`.
- Preserve approved Java `17.0.17`, Spring Boot `3.5.7`, Spring Cloud `2025.0.1`, Maven `3.8.8`, MySQL `8.0.44`, Keycloak `26.0.5`, React/Vite/TypeScript, Node.js `20.11.1`, npm `10.2.4`, Playwright, Tailwind `3.4.17`, Docker context `colima`, Docker Engine `27.4.0`, Docker CLI `29.1.1`, Docker Compose `2.39.2`, and OIDC Authorization Code Flow with PKCE exact constraints where applicable.
- Use REST/JSON microservices, Gateway routing for browser traffic, service-owned databases, and local Docker Compose architecture according to the approved catalog.
- Do not copy POC UI, data, or behavior as implementation authority.
- Do not modify approved requirement-002 or requirement-003 artifacts.
- No architecture, ticket, TDD, implementation, Docker, deployment, QA, or release action is part of this elicitation phase.

## Dependencies

- Existing Keycloak identity and bearer-token scope.
- Existing banking/account services and approved architecture remain traceable where applicable.
- Owner decisions for beneficiary fields and account/beneficiary lifecycle behavior.
- A later approved architecture will resolve repositories, API contracts, persistence, and routing.

## Open Questions

| ID   | Question                                         | Status   | Resolution                                                                               |
| ---- | ------------------------------------------------ | -------- | ---------------------------------------------------------------------------------------- |
| None | No unresolved requirement clarification remains. | resolved | Proceed with the owner-approved elicitation answers in the resolved clarification table. |

## Resolved Clarifications

| ID        | Question                                                       | Owner Answer                                                                                                                         | Applied To                                    |
| --------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| C-004-001 | What roles are requested?                                      | The owner requests ADMIN and CUSTOMER roles.                                                                                         | Role scope.                                   |
| C-004-002 | Who should add accounts?                                       | An ADMIN should add an account for a user.                                                                                           | FR-002.                                       |
| C-004-003 | What account visibility is requested?                          | A customer should view only authorized accounts.                                                                                     | FR-003.                                       |
| C-004-004 | What beneficiary operations are requested?                     | A customer should be able to add and view beneficiaries.                                                                             | FR-004 and FR-005.                            |
| C-004-005 | Which currency is supported?                                   | INR is the only supported currency.                                                                                                  | FR-006 and scope.                             |
| C-004-006 | When may ADMIN account creation occur?                         | Both registration and later account creation for an existing registered CUSTOMER are in scope.                                       | FR-002 and account lifecycle.                 |
| C-004-007 | What exact account number format applies?                      | Use exactly 12 numeric digits.                                                                                                       | Account creation and uniqueness.              |
| C-004-008 | What beneficiary fields are required?                          | Store beneficiary name, account holder name, account number, IFSC, and nickname.                                                     | Beneficiary add/view requirements.            |
| C-004-009 | Which beneficiary scope applies?                               | Beneficiaries are internal GX Bank beneficiaries only. No external bank beneficiary or transfer scope is included.                   | Beneficiary scope and out-of-scope decisions. |
| C-004-010 | May beneficiaries be edited or deleted?                        | The MVP includes add and view only; edit and delete are excluded.                                                                    | Beneficiary lifecycle scope.                  |
| C-004-011 | How are roles assigned and may an ADMIN own customer accounts? | ADMIN and CUSTOMER remain mutually exclusive; an identity has only one role, and an Admin is separate from a customer account owner. | Role model and account ownership.             |
| C-004-012 | What initial account values apply?                             | A newly created account starts with INR 10000 and active status.                                                                     | Account creation requirements.                |

## Acceptance Summary

The elicited MVP is for mutually exclusive ADMIN and CUSTOMER roles. An ADMIN can create accounts for registration and existing registered customers. A CUSTOMER views only authorized accounts and can add/view internal GX Bank beneficiaries. Beneficiary records contain beneficiary name, account holder name, account number, IFSC, and nickname. Edit and delete, external beneficiaries, and transfer operations are excluded. Account numbers use exactly 12 numeric digits. New accounts use INR 10000 and active status. No alternate currency is supported.

## Approval

- Status: approved
- Approved by: owner
- Approved at: "2026-12-20T08:28:15Z"
