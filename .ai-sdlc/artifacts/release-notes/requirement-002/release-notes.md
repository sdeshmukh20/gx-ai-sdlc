# Release Notes

- Requirement: requirement-002
- Epic Ticket: TICKET-008
- Epic Feature Branch Pattern: feature/TICKET-008-identity
- Release Tag Pattern: release/requirement-002/TICKET-008
- Release Status: NOT_READY — evidence-only pass awaiting owner resolution and approvals
- Approved By:
- Approved At:

## Release Summary

Requirement-002 adds GX identity and authentication across `gx-identity-server`, `gx-infra`, `gx-bank-ui`, `gx-gateway`, and `gx-api-account`. Architecture-v3 is approved and no GX OpenAPI operation or shared component changed.

The evidence pass finds three Stories in `QA_DONE` and eligible only for later owner-approved closure: TICKET-011, TICKET-012, and TICKET-013. The release cannot close TICKET-008 or be tagged until TICKET-009 and TICKET-010 complete the required lifecycle/release-ready evidence and all required child Stories/subtasks are closed.

## Features

- Custom Keycloak `26.0.5` identity server, `gxbank` realm, and `gxweb` PKCE public client.
- Registration/login/logout Tailwind `3.4.17` theme integration and browser OIDC Authorization Code Flow with PKCE.
- Gateway and backend bearer-token validation, CORS, sanitized failures, and X-Request-ID correlation.
- MySQL `8.0.44` identity persistence and local Compose topology bindings.

## Fixes

- TICKET-012 defect DEF-TICKET-012-QA-001 is CLOSED after deterministic Maven timeout remediation and PR 4 merge.

## Infrastructure and Operations

- TICKET-009 is DEPLOYED for binding-only infrastructure scope; effective Compose configuration SHA-256 is `99c9222e27c4ba52dd04077c3ce0c8d4333dceab2596e1ef9f8d0ff06f664cdc`.
- TICKET-010 is DEPLOYED with MySQL and Keycloak healthy and issuer discovery HTTP 200 at `http://localhost:8180/realms/gxbank`.
- TICKET-011 is deployed and QA_DONE on `gx-bank-ui:5173`.
- TICKET-012 is deployed and QA_DONE on `gx-gateway:8081`.
- TICKET-013 is deployed and QA_DONE with an internal backend health endpoint and no host port publication.

## Architecture and Contracts

- Architecture: architecture-v3, approved 2026-12-18T18:41:57Z.
- Contract impact: none; no new or changed GX REST operations or shared components.
- Contract validation: unchanged generated contract behavior.

## Ticket and PR Evidence

| Ticket | Repository | Status | Story Branch | Epic Feature Branch | PR | Merge Commit | QA Evidence |
| ------ | ---------- | ------ | ------------ | ------------------- | --- | ------------ | ----------- |
| TICKET-008 | gx-identity-server | APPROVED | N/A | feature/TICKET-008-identity | N/A | N/A | Epic; no close approval |
| TICKET-009 | gx-infra | DEPLOYED | story/TICKET-009-local-infra | feature/TICKET-008-identity | 2 and 3 | 7fcd86fe3ac47ccd8ad423c06ad41b9128127ab6 / 38618ed375051032a280d759baea92392f41845b | No QA report recorded; binding-only deployment scope |
| TICKET-010 | gx-identity-server | DEPLOYED | story/TICKET-010-identity | feature/TICKET-008-identity | 1 | 0dd9d668b9cef229309e539eac2819037b3ebd48 | No QA report recorded |
| TICKET-011 | gx-bank-ui | QA_DONE | story/TICKET-011-frontend-auth | feature/TICKET-008-identity | 3 | 9bf2762a4ab3d6d9e819ebd12b70de21b322047d | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-011-qa-report.md` |
| TICKET-012 | gx-gateway | QA_DONE | story/TICKET-012-gateway-policy | feature/TICKET-008-identity | 4 | f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3 | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-012-qa-report.md` |
| TICKET-013 | gx-api-account | QA_DONE | story/TICKET-013-backend-oidc | feature/TICKET-008-identity | 3 | fbd6034e9a381b270db18462498e3cd13af2e59e | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-013-qa-report.md` |

## Deployment Evidence

| Repository | Feature Branch | HEAD | Image/Artifact | Health or Artifact Result | Deployment Result |
| ---------- | ------------- | ---- | -------------- | ------------------------- | ----------------- |
| gx-infra | feature/TICKET-008-identity | Pending independent remote HEAD verification | Compose topology / merge 38618ed375051032a280d759baea92392f41845b | Binding-only configuration hash 99c9222e27c4ba52dd04077c3ce0c8d4333dceab2596e1ef9f8d0ff06f664cdc | Owner-confirmed DEPLOYED; no runtime activation |
| gx-identity-server | feature/TICKET-008-identity | Pending independent remote HEAD verification | gx-identity-server:ticket-010 | MySQL and Keycloak healthy; discovery HTTP 200 | Owner-confirmed DEPLOYED |
| gx-bank-ui | feature/TICKET-008-identity | 9bf2762a4ab3d6d9e819ebd12b70de21b322047d merge commit evidence | gx-bank-ui:ticket-011-local | Frontend HTTP 200; issuer HTTP 200; Docker healthy | DEPLOYED and QA_DONE |
| gx-gateway | feature/TICKET-008-identity | f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3 merge evidence | gx-gateway:ticket-012-local | /actuator/health HTTP 200 UP | DEPLOYED and QA_DONE |
| gx-api-account | feature/TICKET-008-identity | fbd6034e9a381b270db18462498e3cd13af2e59e merge evidence | gx-api-account:ticket-013-local | Docker healthy; public HTTP 200; missing bearer HTTP 401 | DEPLOYED and QA_DONE |

Remote feature-branch HEAD, worktree cleanliness, and local/remote tag verification could not be completed in this pass because the terminal environment lost the Git executable from PATH. The existing Ticket evidence provides merge provenance, but independent verification remains a release blocker before tag creation.

## Release Tags

| Repository | Tag Name | Target Branch | Target Commit | Local Tag State | Remote Push State |
| ---------- | -------- | ------------- | ------------- | --------------- | ----------------- |
| gx-infra | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | Not verified | Not created | Not pushed |
| gx-identity-server | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | Not verified | Not created | Not pushed |
| gx-bank-ui | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | Not verified | Not created | Not pushed |
| gx-gateway | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | Not verified | Not created | Not pushed |
| gx-api-account | release/requirement-002/TICKET-008 | feature/TICKET-008-identity | Not verified | Not created | Not pushed |

- No tag was created or pushed.
- Existing tags were not moved or overwritten.
- Tag creation is blocked until explicit owner tag-creation approval, independent repository verification, and release closure readiness.

## QA Summary

| Ticket | Specialist | Result | QA Report | Defects/Closure |
| ------ | ---------- | ------ | --------- | --------------- |
| TICKET-011 | FE_QA | PASS | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-011-qa-report.md` | None |
| TICKET-012 | BE_QA | PASS | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-012-qa-report.md` | DEF-TICKET-012-QA-001 CLOSED |
| TICKET-013 | BE_QA | PASS | `.ai-sdlc/artifacts/qa/requirement-002/TICKET-013-qa-report.md` | None |

TICKET-009 and TICKET-010 have deployment evidence but no QA report in `.ai-sdlc/artifacts/qa/requirement-002` and are not `QA_DONE`.

## Known Issues

- TICKET-012 runtime route verification has blocked upstream/public-route checks and no resolved protected-route signature; QA still passed component scope and this remains visible in the QA report.
- Independent Git feature-branch and tag verification was not completed in the terminal pass.

## Breaking Changes

- None recorded for the unchanged OpenAPI contract.

## Upgrade Notes

- Activate the approved local identity runtime only through the established Local Docker lifecycle and explicit owner approval.
- Preserve the approved realm `gxbank`, public client `gxweb`, issuer `http://localhost:8180/realms/gxbank`, and frontend origin `http://localhost:5173`.

## Validation Summary

- Requirement-002 approved by owner: 2026-12-18T18:18:48Z.
- Architecture-v3 approved by owner: 2026-12-18T18:41:57Z.
- Ticket set approved for TICKET-008 through TICKET-013.
- TICKET-011: QA_DONE with 6 unit tests, 7 Playwright tests, build, lint, and Docker health evidence.
- TICKET-012: QA_DONE with 5 Maven tests and no defects after closure of DEF-TICKET-012-QA-001.
- TICKET-013: QA_DONE with 8 Maven tests and public/protected bearer-probe evidence.
- No active defects remain in the QA_DONE tickets; TICKET-009 and TICKET-010 are lifecycle blockers for complete Epic release readiness.

## Closure Summary

- Closed Stories: none
- Closed Subtasks: none
- Epic Status: APPROVED (no closure without explicit release approval)
- Eligible QA_DONE Story closure candidates: TICKET-011, TICKET-012, TICKET-013
- Owner-approved release exceptions: none
- Open release blockers:
  - TICKET-009 is DEPLOYED but not QA_DONE.
  - TICKET-010 is DEPLOYED but not QA_DONE.
  - Complete Epic closure requires every required child Story and direct Subtask to be closed.
  - Independent remote Epic-feature-branch HEAD/worktree/tag verification is pending.
  - No release closure or tag approval event exists in workflow state.

## Approval

- Release content approved by:
- Release closure approved by:
- Tag creation approved by:
- Tag push approved by:
- Approval timestamp:
