# Requirement Specification

- Requirement ID: requirement-005
- Artifact: requirement-005-draft.md
- Original Prompt: requirement-005-original.txt
- Draft Version: 5
- Status: approved

## Overview

Enable administrators to manage IFSC codes and select an IFSC when adding an account from an existing user's detail page.

## Business Goal

Make account creation user-centric and associate each new account with an administrator-selected IFSC code.

## In Scope

- Administrator creation and listing of IFSC codes.
- Administrator listing and selection of existing users, excluding pending users.
- A user detail page with an option to add an account and select an IFSC code.
- Required IFSC mapping for every account, including existing customer accounts.
- Prepopulated IFSC codes for 20 cities, including Mumbai, Pune, Ahmedabad, Surat, Delhi, Bangalore, Hyderabad, and Chennai; the owner recommends a separate IFSC-code/city table.

## Out of Scope

- Adding an IFSC inline during account creation.
- Bank accounts for administrators.

## Functional Requirements

| ID         | Requirement                                                                                        | Priority | Acceptance Criteria                                                                                                                                                                                                                                                       |
| ---------- | -------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-005-001 | An administrator can add an IFSC code associated with a city.                                      | Required | A code has four uppercase alphabetic characters; `MUMB` is the owner's example. City and state are required; the state field accepts a union-territory value for Delhi. Duplicate codes are rejected.                                                                     |
| FR-005-002 | An administrator can view the IFSC list.                                                           | Required | The administrator can open a list of IFSC codes. The 20 city-code pairs listed below are prepopulated.                                                                                                                                                                    |
| FR-005-003 | An administrator can view and select an existing customer, excluding pending users.                | Required | The list contains only customers, not administrators or pending users; selecting a customer opens that customer's detail page. Do not display customer ID or subject ID; the owner delegates selection of other display fields to the future Solution Architecture draft. |
| FR-005-004 | From the selected customer's detail page, an administrator can add an account and select its IFSC. | Required | Only customers can receive accounts; administrators cannot. The administrator must select an existing IFSC code; adding one inline is not supported. Other existing account-creation rules remain unchanged.                                                              |
| FR-005-005 | Every account must be mapped to an IFSC code, including existing customer accounts.                | Required | New accounts are created with an IFSC, and the required IFSC column in the Account table is a foreign key to the IFSC code table. Existing customer accounts are assigned an existing IFSC randomly.                                                                      |

## Non-Functional Requirements

| ID          | Requirement                                                                     | Priority | Acceptance Criteria                                            |
| ----------- | ------------------------------------------------------------------------------- | -------- | -------------------------------------------------------------- |
| NFR-005-001 | Access to the requested administrative actions is restricted to administrators. | Required | A non-administrator cannot perform the administrative actions. |

## Actors and Roles

- Administrator: manages IFSC codes, views non-pending users, and initiates account creation.
- Customer: the selected account recipient. Administrators do not have bank accounts.

## User Stories

- As an administrator, I want to add and view IFSC codes so I can select a code for an account.
- As an administrator, I want to select an existing non-pending user and add an account from that user's details.

## Assumptions

- None approved. Unspecified behavior is not assumed.

## Constraints

- Follow the centralized project constraints and approval workflow.

## Dependencies

- Existing customer accounts require random IFSC mappings. Other existing account-creation rules remain unchanged.

## Open Questions

| ID   | Question                 | Status | Resolution |
| ---- | ------------------------ | ------ | ---------- |
| None | No unresolved questions. | —      | —          |

## Owner-Approved Initial City Codes

These are application codes, not claims about official Indian IFSC values. The owner approved this list; the requirement draft as a whole remains pending approval.

| City        | Code | City          | Code |
| ----------- | ---- | ------------- | ---- |
| Mumbai      | MUMB | Pune          | PUNE |
| Ahmedabad   | AHMD | Surat         | SURT |
| Delhi       | DELH | Bangalore     | BANG |
| Hyderabad   | HYDE | Chennai       | CHEN |
| Kolkata     | KOLK | Jaipur        | JAIP |
| Lucknow     | LUCK | Bhopal        | BHOP |
| Patna       | PATN | Ranchi        | RANC |
| Bhubaneswar | BHUB | Guwahati      | GUWA |
| Kochi       | KOCH | Nagpur        | NAGP |
| Indore      | INDO | Visakhapatnam | VISA |

## Resolved Clarifications

| ID              | Question                                    | Owner Answer                                                                                                    | Applied To                                        |
| --------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Q-008           | Existing IFSC selection or inline addition? | Select an existing IFSC only, from the IFSC code table; no inline addition.                                     | FR-005-004.                                       |
| Q-007 (partial) | IFSC format and city association            | Four uppercase alphabetic characters, for example `MUMB`; the owner recommends a separate IFSC-code/city table. | FR-005-001 and FR-005-002.                        |
| Q-006 (partial) | Existing account mapping                    | Every account must map to an IFSC, including existing customer accounts.                                        | FR-005-005.                                       |
| Q-006 (partial) | Eligible users                              | List customers only; administrators must not have bank accounts.                                                | FR-005-003 and FR-005-004.                        |
| Q-007 (partial) | Duplicate codes                             | Reject duplicate IFSC codes.                                                                                    | FR-005-001.                                       |
| Q-009 (partial) | New account IFSC mapping                    | Create a new account with an IFSC foreign key in the Account table.                                             | FR-005-005.                                       |
| Q-010 (partial) | Initial codes                               | Prepopulate 20 cities, including Mumbai, Pune, Ahmedabad, Surat, Delhi, Bangalore, Hyderabad, and Chennai.      | FR-005-002.                                       |
| Q-006           | Customer display fields                     | Exclude ID and subject ID; use judgment in the future Solution Architecture draft for the remaining fields.     | FR-005-003.                                       |
| Q-007           | Required IFSC fields                        | Both city and state are required.                                                                               | FR-005-001.                                       |
| Q-009           | Account rules and existing account mapping  | Assign existing accounts an IFSC randomly; other existing account-creation rules remain unchanged.              | FR-005-004 and FR-005-005.                        |
| Q-010           | Initial city codes                          | Approved the proposed 20 city-code pairs.                                                                       | FR-005-002 and Owner-Approved Initial City Codes. |
| Q-011           | Delhi state field                           | Accept a union-territory value for Delhi.                                                                       | FR-005-001.                                       |

## Acceptance Summary

All recorded clarifications are resolved. The owner approved this requirement draft.

## Approval

- Status: approved
- Approved by: owner
- Approved at: 2026-12-21T12:33:04Z
