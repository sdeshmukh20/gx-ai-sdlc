# Release Notes

- Requirement: requirement-004
- Epic Ticket: TICKET-014
- Epic Feature Branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
- Epic Feature Branch Pattern: feature/TICKET-NNN-<epic-short-name>
- Release Tag Pattern: release/requirement-004/TICKET-014
- Release Status: NOT_READY — release content, closure, and tags remain unapproved
- Evidence Completed At: 2026-12-21T00:00:00Z
- Approved By: not approved
- Approved At: not approved

## Release Summary

Requirement-004 introduces role-aware account creation and account view, internal beneficiary add/view, banking persistence, Gateway routing, role reconciliation, and frontend role-aware navigation for GX Bank.

The current release pass confirms Epic and hotfix PR merge provenance in all affected application repositories. It does not confirm release eligibility: TICKET-020 remains IN_PROGRESS, TICKET-021 remains BACKLOG, no Ticket has reached QA_DONE for this Requirement, and no owner release-content or closure approval exists.

## Features

- Shared account and beneficiary OpenAPI contract support in `gx-lib-api-account`.
- Banking MySQL database and `gx_banking` infrastructure provision in `gx-infra`.
- Identity role reconciliation and banking bootstrap subjects in `gx-identity-server`.
- Account and beneficiary backend operations and persistence in `gx-api-account`.
- Protected account and beneficiary Gateway routes in `gx-gateway`.
- Role-aware banking frontend work is in progress in `gx-bank-ui`.
- Cross-component validation is planned in direct Epic Subtask TICKET-021.

## Fixes

- Epic hotfix merge PRs were reconciled into the TICKET-014 Epic branches:
  - `gx-lib-api-account` hotfix PR 3, merge commit `33d7af2245bba245c399309bba03061d28b9bd11`.
  - `gx-infra` hotfix PR 6, merge commit `ffba5b5ad743c6677e0ef0763fab203b07c0403c`.
  - `gx-api-account` hotfix PR 7, merge commit `8885bfda1c4ad4636e79912d6e91e0757fddce86`.
  - `gx-gateway` hotfix PR 6, merge commit `7d816ebba5fc9bb98cc154e4b7db1f4c9dc22cb`.
  - `gx-bank-ui` hotfix PR 5, merge commit `c8d287a812069ce3b90cdadc5d1c144321a2934b`.
- A separate identity hotfix merge was not present in the verified Epic branch provenance; TICKET-017 is supported by Story PR 4 merge `4016af9c1b57fe694e8aaa98fbd981ce39494861`.

## Infrastructure and Operations

- TICKET-016 provisioned `gx-mysql-banking` MySQL 8.0.44 and the `gx_banking` schema on the Epic branch; its deployment is owner-confirmed.
- TICKET-017 owner-confirmed the `gx-identity-server:ticket-017` container and `gxbank` issuer discovery.
- TICKET-018 deployment evidence recorded the `gx-api-account:ticket-018-local` image and healthy `/actuator/health` result with owner-confirmed configuration hash `dd48df8166e15ea32578223df4a97b1b3362ac4ee0a7900012459039122167aa`.
- TICKET-019 deployment evidence recorded healthy `gx-gateway:ticket-019-local`, public Gateway HTTP 200, and protected account-route HTTP 401.
- Current verification found the `gx-api-account-epic-14`, `gx-gateway-epic-14`, and `gx-bank-ui-epic-14` containers preserved and healthy; the containers are running ticket-006-era images in the current Docker view, while the release evidence separately records ticket-018/ticket-019 images. This mismatch is recorded as an unresolved release-provenance caveat, not inferred as release-pass evidence.

## Architecture and Contracts

- Architecture: `architecture-v1`, active for requirement-004.
- Contract impact: additive account and beneficiary OpenAPI contract components and operations for requirement-004.
- Contract Story TICKET-015 is at `DEPLOYED` with PR 2 merge `c617ec2da0716d26fc979b31023466e4e9dda2bd` and hotfix follow-up merge `33d7af2245bba245c399309bba03061d28b9bd11`.

## Ticket and PR Evidence

| Ticket     | Repository            | Status      | Story Branch                                     | Epic Feature Branch                                              | PR             | Merge Commit                                                                        | QA Evidence             |
| ---------- | --------------------- | ----------- | ------------------------------------------------ | ---------------------------------------------------------------- | -------------- | ----------------------------------------------------------------------------------- | ----------------------- |
| TICKET-014 | gx-api-account        | IN_PROGRESS | N/A                                              | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | N/A            | N/A                                                                                 | Epic; no close approval |
| TICKET-015 | gx-lib-api-account    | DEPLOYED    | story/TICKET-015-gx-account-beneficiary-contract | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 2 and hotfix 3 | c617ec2da0716d26fc979b31023466e4e9dda2bd / 33d7af2245bba245c399309bba03061d28b9bd11 | No QA report            |
| TICKET-016 | gx-infra              | DEPLOYED    | story/TICKET-016-bank-db                         | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 5 and hotfix 6 | a98cab7c0fed274f387d1b6721c2ebb535fa198d / ffba5b5ad743c6677e0ef0763fab203b07c0403c | No QA report            |
| TICKET-017 | gx-identity-server    | DEPLOYED    | story/TICKET-017-identity-banking-bootstrap      | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 4              | 4016af9c1b57fe694e8aaa98fbd981ce39494861                                            | No QA report            |
| TICKET-018 | gx-api-account        | DEPLOYED    | story/TICKET-018-banking-backend                 | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 6 and hotfix 7 | 858dcf89ac1ea4b4f6ec7c4631f0969f18555f84 / 8885bfda1c4ad4636e79912d6e91e0757fddce86 | No QA report            |
| TICKET-019 | gx-gateway            | DEPLOYED    | story/TICKET-019-banking-gateway                 | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 5 and hotfix 6 | c2741c2069fed7aee08ebfd180104e46b1488b16 / 7d816ebba5fc9bb98cc154e4b7db1f4c9dc22cb  | No QA report            |
| TICKET-020 | gx-bank-ui            | IN_PROGRESS | story/TICKET-020-banking-frontend                | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 4 and hotfix 5 | 79415d5 / c8d287a812069ce3b90cdadc5d1c144321a2934b                                  | No QA report            |
| TICKET-021 | validation-target-set | BACKLOG     | N/A                                              | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | N/A            | N/A                                                                                 | No QA report            |

## Deployment Evidence

| Repository         | Feature Branch                                                   | Local HEAD                               | Remote Epic HEAD                         | Image/Artifact                                                                     | Health or Artifact Result                               | Deployment Result                              |
| ------------------ | ---------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------- | ---------------------------------------------- |
| gx-lib-api-account | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 33d7af2245bba245c399309bba03061d28b9bd11 | 33d7af2245bba245c399309bba03061d28b9bd11 | Contract artifact                                                                  | Contract Story evidence                                 | DEPLOYED                                       |
| gx-infra           | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | ffba5b5ad743c6677e0ef0763fab203b07c0403c | ffba5b5ad743c6677e0ef0763fab203b07c0403c | gx-mysql-banking: mysql 8.0.44                                                     | Container healthy                                       | DEPLOYED owner-confirmed                       |
| gx-identity-server | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 4016af9c1b57fe694e8aaa98fbd981ce39494861 | 4016af9c1b57fe694e8aaa98fbd981ce39494861 | gx-identity-server:ticket-017                                                      | Container healthy; issuer discovery 200                 | DEPLOYED owner-confirmed                       |
| gx-api-account     | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 8885bfda1c4ad4636e79912d6e91e0757fddce86 | 8885bfda1c4ad4636e79912d6e91e0757fddce86 | Evidence: gx-api-account:ticket-018-local; current: epic-14 ticket-006-local image | TICKET-018 health UP/healthy; current container healthy | DEPLOYED evidence exists; current image caveat |
| gx-gateway         | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 7d816ebba5fc9bb98cc154e4b7db1f4c9dc22cb  | 7d816ebba5fc9bb98cc154e4b7db1f4c9dc22cb  | Evidence: gx-gateway:ticket-019-local; current: epic-14 ticket-006-local image     | Public route HTTP 200; protected route HTTP 401         | DEPLOYED evidence exists; current image caveat |
| gx-bank-ui         | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | c8d287a812069ce3b90cdadc5d1c144321a2934b | c8d287a812069ce3b90cdadc5d1c144321a2934b | Evidence/frontend is in progress; current: epic-14 ticket-006-local image          | Frontend root HTTP 200                                  | IN_PROGRESS                                    |

All displayed worktrees were clean and each local Epic branch was tracking the displayed remote Epic branch. The TICKET-014 deployment manifest at `/tmp/gx-TICKET-014-deployment.yaml` is present and owner-approved, with `gx-api-account`/`gx_banking` configuration references.

## Release Tags

| Repository         | Tag Name                           | Target Branch                                                    | Target Commit                            | Local Tag State                              | Remote Push State |
| ------------------ | ---------------------------------- | ---------------------------------------------------------------- | ---------------------------------------- | -------------------------------------------- | ----------------- |
| gx-lib-api-account | release/requirement-004/TICKET-014 | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 33d7af2245bba245c399309bba03061d28b9bd11 | Absent/unchecked until explicit tag approval | Not pushed        |
| gx-infra           | release/requirement-004/TICKET-014 | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | ffba5b5ad743c6677e0ef0763fab203b07c0403c | Absent/unchecked until explicit tag approval | Not pushed        |
| gx-identity-server | release/requirement-004/TICKET-014 | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 4016af9c1b57fe694e8aaa98fbd981ce39494861 | Absent/unchecked until explicit tag approval | Not pushed        |
| gx-api-account     | release/requirement-004/TICKET-014 | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 8885bfda1c4ad4636e79912d6e91e0757fddce86 | Absent/unchecked until explicit tag approval | Not pushed        |
| gx-gateway         | release/requirement-004/TICKET-014 | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | 7d816ebba5fc9bb98cc154e4b7db1f4c9dc22cb  | Absent/unchecked until explicit tag approval | Not pushed        |
| gx-bank-ui         | release/requirement-004/TICKET-014 | feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries | c8d287a812069ce3b90cdadc5d1c144321a2934b | Absent/unchecked until explicit tag approval | Not pushed        |

- No tag was created or pushed.
- Existing tags were not moved or overwritten.
- Tag creation is blocked until separate explicit owner tag-creation approval.
- Tag push is blocked until separate explicit owner push approval.

## QA Summary

| Ticket     | Specialist | Result                | QA Report | Defects/Closure                 |
| ---------- | ---------- | --------------------- | --------- | ------------------------------- |
| TICKET-014 | N/A        | No QA ticket evidence | None      | Epic remains IN_PROGRESS        |
| TICKET-015 | N/A        | No QA evidence        | None      | DEPLOYED; not closure candidate |
| TICKET-016 | N/A        | No QA evidence        | None      | DEPLOYED; not closure candidate |
| TICKET-017 | N/A        | No QA evidence        | None      | DEPLOYED; not closure candidate |
| TICKET-018 | N/A        | No QA evidence        | None      | DEPLOYED; not closure candidate |
| TICKET-019 | N/A        | No QA evidence        | None      | DEPLOYED; not closure candidate |
| TICKET-020 | N/A        | IN_PROGRESS           | None      | Not QA eligible                 |
| TICKET-021 | N/A        | BACKLOG               | None      | Not QA eligible                 |

## Known Issues

- No Requirement-004 QA reports or QA_DONE Tickets exist.
- TICKET-020 remains IN_PROGRESS and TICKET-021 remains BACKLOG.
- The Epic cannot close until all required child Stories and direct Epic Subtasks close.
- Current local API/Gateway/frontend containers use ticket-006-era images in the Docker view, despite separate ticket-018/ticket-019 evidence. The final release provenance should reconcile this before tag creation.
- No owner-approved release content, Story/Epic closure, tag-creation, or tag-push approval event exists.

## Breaking Changes

- None established as approved release evidence.

## Upgrade Notes

- Complete frontend TICKET-020 and cross-component TICKET-021 before release readiness.
- Preserve the approved local banking database, identity realm `gxbank`, Gateway routes, and Epic branch provenance.
- Use the established Local Docker lifecycle and explicit owner approval for final deployment verification.

## Validation Summary

- Architecture-v1 is active and approved for requirement-004.
- All six affected application repositories contain clean, remote-tracking TICKET-014 Epic branches.
- Epic hotfix merges and prior Story merges are recorded in the Ticket index and/or Git evidence.
- Current frontend root HTTP 200, public Gateway dashboard HTTP 200, and protected Gateway account route HTTP 401 were verified.
- Banking MySQL and identity containers were healthy at verification time.
- No QA pass or QA_DONE lifecycle transition exists for requirement-004.
- No ticket closures or tags were created in this pass.

## Closure Summary

- Closed Stories: none
- Closed Subtasks: none
- Epic Status: IN_PROGRESS
- Eligible QA_DONE Story closure candidates: none
- Open or owner-approved exceptions:
  - TICKET-020 must complete development and deployment/QA.
  - TICKET-021 must complete validation.
  - The remaining required Story QA lifecycle must complete.
  - No release exceptions are owner-approved.

## Approval

- Release content approved by:
- Release closure approved by:
- Tag creation approved by:
- Tag push approved by:
- Approval timestamp:
