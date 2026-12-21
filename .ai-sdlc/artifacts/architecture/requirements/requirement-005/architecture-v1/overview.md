# Architecture Overview

- Requirement ID: requirement-005
- Architecture Version: architecture-v1
- Status: approved
- Approved by: owner
- Approved at: 2026-12-21T13:42:53Z
- Activated at:
- Inputs: approved Requirement 005 version 5; owner clarifications Q-012 and Q-013 in workflow state.

## Project Summary

Enable administrator-managed four-letter city codes and customer-centric account creation. The owner additionally directed the beneficiary changes in Q-012/Q-013 as architecture scope beyond the approved requirement; the approved requirement has not been reopened or changed. Architecture approval does not itself approve implementation or downstream phases.

## Architectural Summary

The account service owns codes, accounts, beneficiaries and their integrity constraints. Administrators manage codes and select an existing CUSTOMER; customers continue using account and beneficiary flows. Browser traffic reaches business APIs via the Gateway and generated contract SDK. The identity server remains authoritative for registered identities and realm roles; the account service reconciles customer data as needed.

The account and beneficiary API changes are breaking; see `api-contract-impact.yaml` for the canonical operations and compatibility assessment. Q-012 requires beneficiary account-number/code pair validation and a database foreign constraint, including safe migration of existing rows. Q-017 directs four-character codes everywhere, including existing beneficiary API behavior; preserving the old eleven-character behavior is not part of this design.

## Requirements Traceability

| Requirement or owner direction | Architecture decision | Document |
| --- | --- | --- |
| FR-005-001, FR-005-002 | Administrator creates/lists unique four-letter codes and required city/state; seed the 20 approved pairs. | backend.md, frontend.md |
| FR-005-003, FR-005-004 | List non-pending customers only; select one and create an account with an existing code. Hide IDs in the UI. | backend.md, frontend.md |
| FR-005-005 | Require an account-to-code foreign key; randomly backfill existing accounts once. | backend.md |
| NFR-005-001 | Restrict administration to ADMIN at both Gateway and service; preserve CUSTOMER ownership checks. | backend.md |
| Q-012, Q-013, Q-017 | Owner-directed additional scope: use the four-letter code everywhere, including beneficiaries, with account-number/code pair integrity. | backend.md, frontend.md, api-contract-impact.yaml |

## Component Map

- Infrastructure and local port authority: `infra.md`.
- Backend, identity integration, migration and security: `backend.md`.
- Browser changes and testing: `frontend.md`.
- Canonical API contract impact: `api-contract-impact.yaml`.
- Repository dependency graph: `.ai-sdlc/config/gx-dependency.yaml`, requirement-005 entry.

## Dependency Compatibility

The constraints catalog remains the only source for runtime and tool values. No additional framework is proposed. The official Spring Cloud release-train table associates the catalog's Cloud train with the catalog's Boot line: https://spring.io/projects/spring-cloud. That table reports the train as end-of-life; record this as an operational risk and do not silently upgrade. Exact Java, Maven and generator compatibility with the chosen contract artifact must be validated during the scoped implementation build. The owner-selected target contract version is in the constraints catalog; candidate Git history under `gx-lib-api-account` shows `main` clean at `e7fc59d71d15e0912b58d30395fe257b6f61d62f`, with tag `release/requirement-001/TICKET-001` peeling to `1f07583cfb99c074f766b684565cea8b6efc91` and the POM/OpenAPI metadata declaring `1.0.0`. This is candidate declared/tagged evidence only, not a verified published or approved baseline. The target `2.5.0` remains unapproved as a current-baseline or major-release-sequence decision and Git evidence does not change the constraints catalog.

The current merged main baseline includes pending-user listing/detail, role assignment and My Profile operations in addition to account and beneficiary APIs. Preserve and regression-test these hotfix features; do not infer their absence from earlier architecture.

## Risks

- The four-letter application city codes are not official Indian IFSCs and must not be presented as interoperable bank IFSCs.
- Account request and beneficiary contract changes require coordinated consumer migration; rollback must consider data format and the new constraints.
- Legacy beneficiaries may be orphaned or contain old 11-character values. The proposed migration fails safely on missing target accounts and requires owner-directed remediation; it does not delete beneficiary data.
- The owner reported deleting local account and beneficiary rows on 2026-12-21; this has not been independently verified and does not establish that other environments are empty.
- Identity administration integration uses sensitive credentials; resolve through an approved secret source and do not log them. List customers without exposing IDs on screen.
- The owner explicitly added beneficiary scope without reopening the approved requirement; retain Q-012/Q-013 traceability and require explicit architecture approval before any downstream work.

## Open Questions

- Q-014 resolved: the owner selected an exact target contract version, recorded in the constraints catalog.
- Q-016: Candidate evidence establishes only that the existing contract repository has a clean `main`, tag `release/requirement-001/TICKET-001`, and declared POM/OpenAPI versions of `1.0.0`. It does not verify publication/deployment or approve the baseline or target sequence. Owner confirmation is still required for the approved current contract baseline and whether catalog target `2.5.0` is the intended major-line release for this breaking change.
- Q-015 resolved: the owner authorized adding the Requirement 005 draft dependency graph to the tracker. The graph remains subject to architecture approval.
- Q-017 resolved: the owner directed four-character codes everywhere, including existing beneficiary behavior; existing clients require coordinated migration.
- If migration finds orphan beneficiary rows, stop and obtain owner-directed remediation; do not infer permission to delete or alter them.

## Approval

- Status: approved
- Approved by: owner
- Approved at: 2026-12-21T13:42:53Z
