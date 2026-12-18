# Release Notes

- Requirement: requirement-001
- Epic Ticket: TICKET-001
- Epic Feature Branch Pattern: `feature/TICKET-001-dash`
- Release Tag Pattern: `release/requirement-001/TICKET-001`
- Release Status: Complete
- Prepared At: 2026-12-18T16:30:24Z
- Approved By: owner
- Approved At: 2026-12-18T16:34:24Z

## Release Summary

Requirement-001 delivers an anonymous public dashboard message across the GX REST/JSON stack. A browser visitor can open the dashboard and see the exact API-returned text `Hello, this is GX Bank`. The message is static and changes only through redeployment.

The implementation spans the contract library, backend, Gateway, frontend, and local infrastructure repositories.

## Features

- Published the immutable contract coordinate `com.gx:gx-lib-api-account:1.0.0`.
- Added public operation `GET /api/public/dashboard-message` with exact response schema and text.
- Implemented the backend public dashboard operation with anonymous access, request-ID propagation, and no database/runtime update mechanism.
- Added Gateway routing, public anonymous access, CORS, health, and request-ID behavior.
- Added React/Vite/TypeScript dashboard rendering, loading/unavailable states, contract SDK integration, and Playwright coverage.
- Provided reproducible local Docker Compose topology and host-port isolation.

## Fixes

- Restored contract repository provenance and closed TICKET-002 repository mismatch defect.
- Added Gateway support for local frontend origins `http://localhost:5173` and `http://127.0.0.1:5173` for TICKET-004 remediation.
- Updated TICKET-005 Playwright and environment configuration for Gateway port `8081` and frontend origin coverage.
- Closed the TICKET-005 owner-approved QA defects after remediation and owner closure.

## Infrastructure and Operations

- Docker context: `colima`
- Docker Engine: `27.4.0`
- Docker CLI: `29.1.1`
- Docker Compose: `2.39.2`
- Central compose project/profile: `gx-app` / `ticket-006`
- Frontend host port: `5173`
- Gateway host port: `8081`
- Backend port: internal `8080` only
- Compose application network: `gx-app-network`
- Images verified during the final feature-branch deployment:
  - `gx-api-account:ticket-006-local`
  - `gx-gateway:ticket-006-local`
  - `gx-bank-ui:ticket-006-local`

## Architecture and Contracts

- Architecture version: `architecture-v1`
- Contract Maven coordinate: `com.gx:gx-lib-api-account:1.0.0`
- OpenAPI operation: `getDashboardMessage`
- HTTP route: `GET /api/public/dashboard-message`
- Response: `200 application/json`
- Exact text: `Hello, this is GX Bank`
- Java OpenAPI Generator: `7.16.0`
- TypeScript OpenAPI Generator CLI: `7.14.0`
- Static behavior: redeployment is required to change the message.

## Ticket and PR Evidence

| Ticket     | Repository         | Status  | Story Branch                      | Epic Feature Branch     |                           PR | Merge Commit                                                                        | QA Evidence                    |
| ---------- | ------------------ | ------- | --------------------------------- | ----------------------- | ---------------------------: | ----------------------------------------------------------------------------------- | ------------------------------ |
| TICKET-002 | gx-lib-api-account | QA_DONE | story/TICKET-002-public-dashboard | feature/TICKET-001-dash |                            1 | 1f07583cfb99c074f766bba684565cea8b6efc91                                            | TICKET-002 QA report           |
| TICKET-003 | gx-api-account     | QA_DONE | story/TICKET-003-public-dashboard | feature/TICKET-001-dash |         1 / Docker support 2 | 72a9605c2386964be88c25cd8cacd72b6eb51f0                                             | TICKET-003 QA report           |
| TICKET-004 | gx-gateway         | QA_DONE | story/TICKET-004-gateway-route    | feature/TICKET-001-dash |            1 / remediation 2 | e80da3eac5e818abf9ddfe894152ec12a2149371 / a3d28a741449701747d9cc406c7bccf7334bc570 | TICKET-004 QA report           |
| TICKET-005 | gx-bank-ui         | QA_DONE | story/TICKET-005-public-dash      | feature/TICKET-001-dash |            1 / remediation 2 | a846d4d751d481238b3977eaf1e18d57daee0d4b / 6647da63429e88bf2aedc0f59faf9ffa605db47e | TICKET-005 QA report           |
| TICKET-006 | gx-infra           | QA_DONE | story/TICKET-006-dash-stack       | feature/TICKET-001-dash |                            1 | fbdb4a34e60b3148f4fe23d78df6fae3b54a5bd4                                            | Owner-waived infrastructure QA |
| TICKET-007 | gx-infra           | QA_DONE | story/TICKET-007-docker           | feature/TICKET-001-dash | Not recorded in Ticket index | Not recorded in Ticket index                                                        | Owner-waived infrastructure QA |

## Deployment Evidence

| Repository         | Epic Feature Branch     | HEAD                                     | Image/Artifact                  | Health or Artifact Result         | Deployment Result              |
| ------------------ | ----------------------- | ---------------------------------------- | ------------------------------- | --------------------------------- | ------------------------------ |
| gx-lib-api-account | feature/TICKET-001-dash | 1f07583cfb99c074f766bba684565cea8b6efc91 | com.gx:gx-lib-api-account:1.0.0 | JAR and OpenAPI resource verified | Artifact/contract available    |
| gx-api-account     | feature/TICKET-001-dash | 69c3bb5dbd488a60987c513afdca91dd1eaef655 | gx-api-account:ticket-006-local | Healthy                           | Running internally             |
| gx-gateway         | feature/TICKET-001-dash | a3d28a741449701747d9cc406c7bccf7334bc570 | gx-gateway:ticket-006-local     | Healthy                           | Running on host port 8081      |
| gx-bank-ui         | feature/TICKET-001-dash | 6647da63429e88bf2aedc0f59faf9ffa605db47e | gx-bank-ui:ticket-006-local     | Healthy                           | Running on host port 5173      |
| gx-infra           | feature/TICKET-001-dash | fbdb4a34e60b3148f4fe23d82dfd24b1cc5fd4b0 | Docker Compose topology         | Central runtime stack verified    | Containers running and healthy |

Final live public verification returned HTTP 200 and:

```json
{ "dashboardMessage": "Hello, this is GX Bank" }
```

## Release Tags

Release tags are created in this draft. The following annotated tags were created and pushed:

| Repository         | Proposed Tag Name                  | Target Branch           | Target Commit                            | Local Tag State                                                        | Remote Push State |
| ------------------ | ---------------------------------- | ----------------------- | ---------------------------------------- | ---------------------------------------------------------------------- | ----------------- |
| gx-lib-api-account | release/requirement-001/TICKET-001 | feature/TICKET-001-dash | 1f07583cfb99c074f766bba684565cea8b6efc91 | Annotated tag created; object 4fdc288693738f6b58ee246f1922e95846453a76 | Pushed            |
| gx-api-account     | release/requirement-001/TICKET-001 | feature/TICKET-001-dash | 69c3bb5dbd488a60987c513afdca91dd1eaef655 | Annotated tag created; object 2bb0b94bb1b2b4ce122eb47e0f69ae78636fd19e | Pushed            |
| gx-gateway         | release/requirement-001/TICKET-001 | feature/TICKET-001-dash | a3d28a741449701747d9cc406c7bccf7334bc570 | Annotated tag created; object 107ab3d07f388d992d001f4d21fc2b5b4102025a | Pushed            |
| gx-bank-ui         | release/requirement-001/TICKET-001 | feature/TICKET-001-dash | 6647da63429e88bf2aedc0f59faf9ffa605db47e | Annotated tag created; object 5771a8e3b24ba592312bbafb91a238bfb040dae5 | Pushed            |
| gx-infra           | release/requirement-001/TICKET-001 | feature/TICKET-001-dash | fbdb4a34e60b3148f4fe23d82dfd24b1cc5fd4b0 | Annotated tag created; object 1f1e87f7cd394dea01bf6f64b4adc5965f7c01df | Pushed            |

Each tag must be annotated. Existing tags must not be moved or overwritten.

## QA Summary

| Ticket     | Specialist     | Result                       | QA Report             | Defects/Closure                                                 |
| ---------- | -------------- | ---------------------------- | --------------------- | --------------------------------------------------------------- |
| TICKET-002 | BE_API_SPEC_QA | PASS                         | TICKET-002 QA report  | DEF-TICKET-002-QA-001 closed                                    |
| TICKET-003 | BE_QA          | PASS                         | TICKET-003 QA report  | No open defects                                                 |
| TICKET-004 | BE_QA          | PASS                         | TICKET-004 QA report  | DEF-TICKET-004-QA-001 resolved                                  |
| TICKET-005 | FE_QA          | Owner-approved QA completion | TICKET-005 QA report  | DEF-TICKET-005-QA-001 and DEF-TICKET-005-QA-002 closed by owner |
| TICKET-006 | INFRA_QA       | Owner-waived                 | No separate QA report | Marked QA_DONE by explicit owner instruction                    |
| TICKET-007 | INFRA_QA       | Owner-waived                 | No separate QA report | Marked QA_DONE by explicit owner instruction                    |

## Known Issues

- TICKET-005 retains explicit owner-approved QA closure rather than a fresh post-remediation QA pass.
- TICKET-006 and TICKET-007 were marked `QA_DONE` through explicit owner waiver rather than separate INFRA QA reports.
- Docker image-tag constraints were owner-excluded for the TICKET-005 QA run.

## Breaking Changes

- None identified in the approved additive contract scope.

## Upgrade Notes

- Deploy the Epic feature branches or approved release-tagged feature heads together.
- Keep the contract coordinate at `com.gx:gx-lib-api-account:1.0.0` for backend and frontend consumers.
- Publish only frontend and Gateway host ports; keep backend port internal.
- Preserve public anonymous route, CORS, and `X-Request-ID` behavior.

## Validation Summary

- Contract JAR and OpenAPI resources validated.
- Java and TypeScript generation validated.
- Backend Maven tests and public route behavior passed.
- Gateway Maven tests and live public route behavior passed.
- Frontend build and component tests passed.
- Live Docker stack was healthy and returned the exact public message.
- TICKET-006 and TICKET-007 closure is owner-waived where separate INFRA QA reports are absent.

## Closure Summary

- Closed Stories: TICKET-002, TICKET-003, TICKET-004, TICKET-005, TICKET-006, TICKET-007
- Closed Subtasks: None recorded
- Epic Status: TICKET-001 CLOSED
- Open or owner-approved exceptions: TICKET-005 owner-approved QA closure and TICKET-006/TICKET-007 owner-waived QA closure are recorded as exceptions.

## Approval

- Release content approved by: owner
- Release closure approved by: owner
- Tag creation approved by: owner
- Tag push approved by: owner
- Approval timestamp: 2026-12-18T16:34:24Z
