# Release Notes

- Requirement: requirement-002
- Epic Ticket: TICKET-008
- Epic Feature Branch Pattern: feature/TICKET-008-identity
- Release Tag Pattern: release/requirement-002/TICKET-008
- Release Status: NOT_READY — TICKET-010 Identity QA is explicitly skipped by owner instruction; release closure and tag gates remain unapproved
- Evidence Completed At: 2026-12-19T20:26:23Z

## Release Summary

Requirement-002 adds GX identity and authentication across `gx-identity-server`, `gx-infra`, `gx-bank-ui`, `gx-gateway`, and `gx-api-account`. Architecture-v3 is approved and no GX OpenAPI operation or shared component changed.

The current evidence pass confirms TICKET-009 is `QA_DONE` and DEF-TICKET-009-QA-001 is resolved. TICKET-010 remains `DEPLOYED`: the owner explicitly instructed that TICKET-010 Identity QA be skipped and that no Identity QA be started or run. TICKET-010 is therefore excluded from QA completion and release closure evidence; it must not be falsely recorded as `QA_DONE`. TICKET-011, TICKET-012, and TICKET-013 are `QA_DONE`. TICKET-008 remains approved and open.

## Features

- Custom Keycloak `26.0.5` identity server, `gxbank` realm, and `gxweb` PKCE public client.
- Registration/login/logout Tailwind `3.4.17` theme integration and browser OIDC Authorization Code Flow with PKCE.
- Gateway and backend bearer-token validation, CORS, sanitized failures, and X-Request-ID correlation.
- MySQL `8.0.44` identity persistence and local Compose topology bindings.

## Fixes

- DEF-TICKET-009-QA-001 is RESOLVED after Epic branch provenance, follow-up merge ancestry, clean worktree, `.env` ignore, and both Compose environment render validations passed.
- DEF-TICKET-012-QA-001 is CLOSED after deterministic Maven timeout remediation and PR 4 merge.

## Infrastructure and Operations

- TICKET-009 is QA_DONE with binding-only infrastructure scope. The approved Epic HEAD is `91092b2360d6a4010e4417bc30d56730ffeb5de5`; follow-up merge `38618ed375051032a280d759baea92392f41845b` is contained and `.env`/`.env.example` Compose validation passed.
- TICKET-010 is DEPLOYED with MySQL and Keycloak healthy and issuer discovery HTTP 200 at `http://localhost:8180/realms/gxbank`. Identity QA was explicitly skipped by owner instruction; the skip record is `.ai-sdlc/artifacts/qa/requirement-002/TICKET-010-qa-report.md` and no QA_DONE transition is recorded.
- TICKET-011 is deployed and QA_DONE on `gx-bank-ui:5173`.
- TICKET-012 is deployed and QA_DONE on `gx-gateway:8081`.
- TICKET-013 is deployed and QA_DONE with an internal backend health endpoint and no host port publication.

## Architecture and Contracts

- Architecture: architecture-v3, approved 2026-12-18T18:41:57Z.
- Contract impact: none; no new or changed GX REST operations or shared components.
- Contract validation: unchanged generated contract behavior.

## Ticket and PR Evidence

| Ticket     | Repository         | Status   | Story Branch                    | Epic Feature Branch         | PR                         | Merge Commit                                                                                  | QA Evidence                                                                                                                                         |
| ---------- | ------------------ | -------- | ------------------------------- | --------------------------- | -------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| TICKET-008 | gx-identity-server | APPROVED | N/A                             | feature/TICKET-008-identity | N/A                        | N/A                                                                                           | Epic; no close approval                                                                                                                             |
| TICKET-009 | gx-infra           | QA_DONE  | story/TICKET-009-local-infra    | feature/TICKET-008-identity | 2 and 3, plus cleanup PR 4 | 38618ed375051032a280d759baea92392f41845b / Epic HEAD 91092b2360d6a4010e4417bc30d56730ffeb5de5 | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-009-qa-report.md`                                                                                     |
| TICKET-010 | gx-identity-server | DEPLOYED | story/TICKET-010-identity       | feature/TICKET-008-identity | 1                          | 0dd9d668b9cef229309e539eac2819037b3ebd48                                                      | Identity QA explicitly skipped; skip report at `.ai-sdlc/artifacts/qa/requirement-002/TICKET-010-qa-report.md`; not eligible for QA_DONE or closure |
| TICKET-011 | gx-bank-ui         | QA_DONE  | story/TICKET-011-frontend-auth  | feature/TICKET-008-identity | 3                          | 9bf2762a4ab3d6d9e819ebd12b70de21b322047d                                                      | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-011-qa-report.md`                                                                                     |
| TICKET-012 | gx-gateway         | QA_DONE  | story/TICKET-012-gateway-policy | feature/TICKET-008-identity | 4                          | f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3                                                      | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-012-qa-report.md`                                                                                     |
| TICKET-013 | gx-api-account     | QA_DONE  | story/TICKET-013-backend-oidc   | feature/TICKET-008-identity | 3                          | fbd6034e9a381b270db18462498e3cd13af2e59e                                                      | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-013-qa-report.md`                                                                                     |

## Deployment Evidence

| Repository         | Feature Branch              | Remote Epic HEAD                         | Merge Containment                       | Worktree/Branch Verification                                              | Deployment Result                        |
| ------------------ | --------------------------- | ---------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------- |
| gx-infra           | feature/TICKET-008-identity | 91092b2360d6a4010e4417bc30d56730ffeb5de5 | TICKET-009 follow-up 38618ed3 contained | Clean; feature branch tracks origin                                       | QA_DONE binding-only                     |
| gx-identity-server | feature/TICKET-008-identity | 8078ce0b910a0255b8022883d06b5658edc49271 | TICKET-010 0dd9d668 contained           | Clean; feature branch tracks origin                                       | DEPLOYED; Identity QA explicitly skipped |
| gx-bank-ui         | feature/TICKET-008-identity | 9bf2762a4ab3d6d9e819ebd12b70de21b322047d | TICKET-011 9bf2762a contained           | Local branch is wrong: `poc/banking-customer-admin`; remote epic verified | DEPLOYED and QA_DONE                     |
| gx-gateway         | feature/TICKET-008-identity | f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3 | TICKET-012 f9b38572 contained           | Clean; feature branch tracks origin                                       | DEPLOYED and QA_DONE                     |
| gx-api-account     | feature/TICKET-008-identity | fbd6034e9a381b270db18462498e3cd13af2e59e | TICKET-013 fbd6034e contained           | Clean; feature branch tracks origin                                       | DEPLOYED and QA_DONE                     |

## Release Tags

| Repository         | Tag Name                           | Target Branch               | Target Commit                            | Local Tag State | Remote Push State |
| ------------------ | ---------------------------------- | --------------------------- | ---------------------------------------- | --------------- | ----------------- |
| gx-infra           | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | 91092b2360d6a4010e4417bc30d56730ffeb5de5 | Absent          | Absent            |
| gx-identity-server | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | 8078ce0b910a0255b8022883d06b5658edc49271 | Absent          | Absent            |
| gx-bank-ui         | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | 9bf2762a4ab3d6d9e819ebd12b70de21b322047d | Absent          | Absent            |
| gx-gateway         | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3 | Absent          | Absent            |
| gx-api-account     | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | fbd6034e9a381b270db18462498e3cd13af2e59e | Absent          | Absent            |

- No tag was created or pushed.
- Existing tags were not moved or overwritten.
- Tag creation is blocked until separate explicit owner tag-creation approval, independent repository verification, and release closure readiness.

## QA Summary

| Ticket     | Specialist | Result           | QA Report                                                       | Defects/Closure                                                               |
| ---------- | ---------- | ---------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| TICKET-009 | INFRA_QA   | PASS             | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-009-qa-report.md` | DEF-TICKET-009-QA-001 RESOLVED                                                |
| TICKET-010 | None       | SKIPPED BY OWNER | None                                                            | No QA started or run; lifecycle remains DEPLOYED; excluded from release scope |
| TICKET-011 | FE_QA      | PASS             | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-011-qa-report.md` | None                                                                          |
| TICKET-012 | BE_QA      | PASS             | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-012-qa-report.md` | DEF-TICKET-012-QA-001 CLOSED                                                  |
| TICKET-013 | BE_QA      | PASS             | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-013-qa-report.md` | None                                                                          |

## Known Issues

- TICKET-010 remains `DEPLOYED`; Identity QA was explicitly skipped by owner instruction, so it must not be promoted to `QA_DONE` or treated as a closure candidate.
- TICKET-010 is a documented release blocker/scope exclusion for release closure and Epic closure readiness.

## Breaking Changes

- None recorded for the unchanged OpenAPI contract.

## Upgrade Notes

- Activate the approved local identity runtime only through the established Local Docker lifecycle and explicit owner approval.
- Preserve the approved realm `gxbank`, public client `gxweb`, issuer `http://localhost:8180/realms/gxbank`, and frontend origin `http://localhost:5173`.

## Validation Summary

- Requirement-002 approved by owner: 2026-12-18T18:18:48Z.
- Architecture-v3 approved by owner: 2026-12-18T18:41:57Z.
- Ticket set approved for TICKET-008 through TICKET-013.
- TICKET-009: QA_DONE with Compose/static topology validation and resolved infrastructure provenance defect.
- TICKET-010: DEPLOYED; deployment/runtime evidence exists; Identity QA was explicitly skipped by owner instruction; the skip record is `.ai-sdlc/artifacts/qa/requirement-002/TICKET-010-qa-report.md` and no QA_DONE transition.
- TICKET-011: QA_DONE with 6 unit tests, 7 Playwright tests, build, lint, and Docker health evidence.
- TICKET-012: QA_DONE with 5 Maven tests and no defects after closure of DEF-TICKET-012-QA-001.
- TICKET-013: QA_DONE with 8 Maven tests and public/protected bearer-probe evidence.

## Closure Summary

- Closed Stories: none
- Closed Subtasks: none
- Epic Status: APPROVED (no closure without explicit release approval)
- Eligible `QA_DONE` Story closure candidates: TICKET-009, TICKET-011, TICKET-012, TICKET-013
- Ineligible because Identity QA was explicitly skipped: TICKET-010
  - TICKET-010 Identity QA was explicitly skipped by owner instruction; it remains DEPLOYED, with the skip report at `.ai-sdlc/artifacts/qa/requirement-002/TICKET-010-qa-report.md`, and no QA_DONE transition exists.
- Owner-approved release exceptions: none
- Open release blockers:
  - TICKET-010 lacks a QA report and remains `DEPLOYED`.
  - The Epic cannot close because TICKET-010 is not closed and every required child Story must close.
  - `gx-bank-ui` is not currently on its clean Epic feature branch for local tagging verification.
  - No owner release-content, Story/Epic closure, tag-creation, or tag-push approval event exists.
  - No Story or Epic is closed in this pass.

## Approval

- Release content approved by:
- Release closure approved by:
- Tag creation approved by:
- Tag push approved by:
- Approval timestamp:
