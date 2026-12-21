# Architecture Overview

- Requirement ID: requirement-005
- Architecture Version: architecture-v2
- Status: approved
- Approved by: owner
- Approved at: "2026-12-21T13:50:55Z"
- Supersedes: approved architecture-v1; v1 remains immutable.
- Inputs: approved Requirement 005 v5; owner-authorized beneficiary extension Q-012/Q-013/Q-017; approved contract baseline and target decision Q-016.

## Project Summary

Introduce administrator-managed four-character city codes, customer selection and account creation with a required code. The owner additionally directs all beneficiary flows to use this four-character code and require the account-number/code pair to match a local account. This explicit architecture extension does not edit the approved requirement text.

## Architectural Summary

The existing account service owns the IFSC city-code registry, accounts, beneficiaries and their constraints. The account API contract changes incompatibly; its baseline and target are sourced only from the constraints catalog. Contract impact is defined in `api-contract-impact.yaml`. The API/backend/Gateway/frontend changes are coordinated; infrastructure and identity are validation-only unless implementation discovery demonstrates a direct change.

Version history inspection found the current contract repository POM and its immutable release tag declare the same baseline; the tag is candidate evidence, not proof of publication. The owner approved this baseline and the next major target. Details and immutable commit provenance are recorded in workflow clarification Q-016; catalog values are authoritative.

## Requirements Traceability

| Requirement or owner direction | Architecture decision | Document |
| --- | --- | --- |
| FR-005-001, FR-005-002 | Unique four-letter city/state code registry; prepopulate owner-approved city/code set. | backend.md, frontend.md |
| FR-005-003, FR-005-004 | Admin lists non-pending customers, selects a customer and adds an account using an existing code; hide customer/subject IDs from display. | backend.md, frontend.md |
| FR-005-005 | Accounts require a code foreign key; assign legacy accounts a random existing code once. | backend.md |
| NFR-005-001 | ADMIN-only management/create operations; CUSTOMER ownership checks remain. | backend.md, api-contract-impact.yaml |
| Q-012, Q-013, Q-017 | Four-letter code applies to existing beneficiary operations; enforce account-number/code pair integrity. | backend.md, frontend.md, api-contract-impact.yaml |

## Components

- Infrastructure and approved/proposed local ports: `infra.md`.
- Account service, data migration, integrity and security: `backend.md`.
- Admin/customer UI, beneficiary changes and browser tests: `frontend.md`.
- Canonical contract and repository impact: `api-contract-impact.yaml`.
- Repository graph: `.ai-sdlc/config/gx-dependency.yaml`, requirement-005 entry.

## Compatibility and Risks

- Account and beneficiary contract changes are breaking; all contract consumers must migrate in a coordinated release.
- Four-letter codes are application city identifiers, not official bank routing codes; UI and API must not imply interoperability with Indian bank IFSCs.
- Legacy beneficiary data requires preflight and deterministic remediation before adding constraints; no row deletion is assumed.
- Existing login, pending-user review, role assignment, My Profile and customer account behaviors must remain covered by regression tests.
- The approved Spring Cloud/Boot combination is reported end-of-life by the upstream release-train table. Do not silently upgrade; log the compatibility risk for owner review.

## Approval

- Status: approved
- Approved by: owner
- Approved at: "2026-12-21T13:50:55Z"
