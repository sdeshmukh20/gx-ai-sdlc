# TICKET-002 QA Report

## Ticket

- Requirement: requirement-001
- Ticket: TICKET-002
- TDD: TDD-002
- QA Specialist: BE_API_SPEC_QA
- Lifecycle Status Before QA: DEPLOYED
- Lifecycle Status After QA: QA_DONE

## Scope

- Maven coordinate `com.gx:gx-lib-api-account:1.0.0`
- JAR resource `openapi/gx-api-account.yaml`
- Exact operation, security, response, schema, property, and static text
- Java 7.16.0 and TypeScript 7.14.0 SDK generation
- Public/anonymous contract compliance and additive compatibility
- No Docker or application-service integration is required for this contract-only Story

## Environment

- Maven: 3.8.8
- Java: 17.0.17 Zulu
- Node.js: 20.11.1
- npm: 10.2.4
- Java OpenAPI Generator: 7.16.0
- TypeScript OpenAPI Generator CLI: 7.14.0
- No Docker lifecycle action or container operation was used
- QA timestamp: 2026-12-17T14:35:52Z

## Test Summary

| Suite                                        | Executed | Passed | Failed | Blocked |
| -------------------------------------------- | -------: | -----: | -----: | ------: |
| Maven coordinate/local artifact availability |      Yes |      1 |      0 |       0 |
| JAR resource listing                         |      Yes |      1 |      0 |       0 |
| OpenAPI exact field validation               |      Yes |      1 |      0 |       0 |
| Java 7.16.0 generation                       |      Yes |      1 |      0 |       0 |
| TypeScript 7.14.0 generation                 |      Yes |      1 |      0 |       0 |
| Deployed source/repository provenance        |      Yes |      1 |      0 |       0 |

## Contract Tests

- Repository: `gx-lib-api-account`
- Branch: `feature/TICKET-001-dash`
- Exact merged HEAD: `1f07583cfb99c074f766bba684565cea8b6efc91`
- Working tree: clean
- Maven coordinates: `com.gx:gx-lib-api-account:1.0.0`
- JAR: `target/gx-lib-api-account-1.0.0.jar`
- JAR SHA-256: `a1021ad81e1a888145d80130744fa665c884c7a26e1fde2a309d8a3a596ec198`
- JAR resources: `openapi/gx-api-account.yaml` and `openapi/examples/dashboard-message.json` present.
- OpenAPI version: `3.0.3`.
- Operation ID: `getDashboardMessage`.
- Method/path: `GET /api/public/dashboard-message`.
- Anonymous security: `security: []` resolved true.
- Response: `200 application/json` resolved true.
- Schema `$ref`: `#/components/schemas/DashboardMessage`.
- Property: `dashboardMessage` is `string`.
- Exact example/property value: `Hello, this is GX Bank`.
- Java 7.16.0 Maven plugin: `BUILD SUCCESS`; generated `DashboardMessage.getDashboardMessage()` and `ApiApi.getDashboardMessage()` in temporary/target output.
- TypeScript 7.14.0 CLI: generation exit `0`; generated `DashboardMessage`, `dashboardMessage`, and `PublicDashboardApi.getDashboardMessage` in temporary output.

## Defects

| ID                    | Severity | Status | Ticket     |
| --------------------- | -------- | ------ | ---------- |
| DEF-TICKET-002-QA-001 | Blocking | Closed | TICKET-002 |

### DEF-TICKET-002-QA-001: Repository provenance mismatch resolved

- Severity: Blocking
- Closure basis: The contract repository was checked out at merge commit `1f07583cfb99c074f766bba684565cea8b6efc91`, branch `feature/TICKET-001-dash`, and the worktree was clean.
- The deployed merge commit is the exact checked-out HEAD.
- All contract artifact, exact text/schema, Java, and TypeScript checks pass after remediation.
- No contract source or application source was modified by QA.

## Result

- Status: PASS
- Lifecycle: TICKET-002 moved `QA → QA_DONE`.
- Defect: DEF-TICKET-002-QA-001 Closed.
- Approved by: owner remediation and QA rerun authorization
- Timestamp: 2026-12-17T14:35:52Z
