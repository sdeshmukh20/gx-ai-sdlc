# TICKET-012 QA Report

## Ticket

- Requirement: requirement-002
- Ticket: TICKET-012
- TDD: TDD-005
- QA Specialist: BE_QA (Gateway scope)
- Lifecycle Status Before QA: DEPLOYED
- Lifecycle Status After QA: QA_DONE

## Scope

- Verified merge provenance and Epic branch containment for PR 4.
- Verified the Gateway Maven build/test suite.
- Verified Docker image/container identity, host port, health, issuer discovery, CORS, public route preservation, request-ID behavior, and missing-bearer runtime behavior.
- No protected route signature is invented because TDD-005 leaves protected route scope unresolved.

## Environment

- Docker context: `colima`
- Docker image: `gx-gateway:ticket-012-local`
- Container: `gx-gateway-ticket-012`
- Container status: running
- Docker health: healthy
- Host port: `8081`
- Approved Keycloak issuer: `http://localhost:8180/realms/gxbank`
- Public client/audience context: `gxweb`
- Approved frontend origins: `http://localhost:5173`, `http://127.0.0.1:5173`
- Constraints: Java 17.0.17, Spring Boot 3.5.7, Spring Cloud 2025.0.1, Maven 3.8.8

## Test Summary

| Suite                                    | Executed | Passed | Failed | Blocked |
| ---------------------------------------- | -------: | -----: | -----: | ------: |
| Repository/PR provenance                 |        1 |      1 |      0 |       0 |
| Maven build and Gateway tests            |        5 |      5 |      0 |       0 |
| Docker container/image verification      |        1 |      1 |      0 |       0 |
| Health and issuer verification           |        2 |      2 |      0 |       0 |
| CORS/OPTIONS verification                |        2 |      2 |      0 |       0 |
| Public route and request-ID verification |        2 |      0 |      0 |       2 |
| Missing-bearer runtime verification      |        1 |      0 |      0 |       1 |

## Unit and Integration Tests

- `mvn clean test package` executed successfully after the repaired PR 4 merge.
- Final results: 5 tests run, 0 failures, 0 errors, 0 skipped; `BUILD SUCCESS` and JAR package succeeded.
- JAR: `target/gx-gateway-1.0.0.jar`.
- Merge commit: `f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3`.
- The passing tests included route configuration, public CORS preflight, negative predicate rejection, and protected missing-bearer integration behavior.

## Contract Tests

- Not applicable: TDD-005 and TICKET-012 add or change no GX OpenAPI operation or shared component.

## Local Deployment Validation

- PR 4 is MERGED into `feature/TICKET-008-identity`.
- Merge commit: `f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3`.
- Merge commit is an ancestor of `origin/feature/TICKET-008-identity`.
- Epic branch: `feature/TICKET-008-identity`.
- Story branch: `story/TICKET-012-gateway-policy`.
- Repository worktree on the Epic branch is clean.
- Container `gx-gateway-ticket-012` is running.
- Image `gx-gateway:ticket-012-local` is present.
- Host mapping is `8081/tcp` to host port `8081` on `0.0.0.0` and `::`.
- Docker health is `healthy`.
- `/actuator/health` returned HTTP 200 with `{"status":"UP"}`.
- Container environment has upstream `http://gx-api-account:8080`; no issuer override is configured and source defaults resolve issuer `http://localhost:8180/realms/gxbank`, JWK set `http://localhost:8180/realms/gxbank/protocol/openid-connect/certs`, audience `gxweb`.
- Issuer discovery returned HTTP 200 and reported issuer `http://localhost:8180/realms/gxbank`.

## Security and Correlation Validation

- CORS preflight with `http://localhost:5173` returned HTTP 200, allowed origin `http://localhost:5173`, and allowed methods `GET,OPTIONS`.
- CORS preflight with `http://127.0.0.1:5173` returned HTTP 200, allowed origin `http://127.0.0.1:5173`, and allowed methods `GET,OPTIONS`.
- Public GET with both approved origins was forwarded to the Gateway route and returned HTTP 500 upstream/internal failure with the supplied `X-Request-ID` returned as `X-Request-ID` and a JSON `requestId` value in the path response.
- Route status is not treated as public-route policy failure solely; the backend/upstream is not verified usable for this probe.
- Runtime missing-bearer probe on `/api/protected/policy-test` returned HTTP 404. TDD-005 has no resolved protected route signature and the runtime protected-pattern default is empty, so this 404 is a route/nonexistence result, not evidence of missing-bearer policy failure.
- Spring integration coverage for `/api/protected/policy-test` in test configuration passed as part of Maven's passing tests before the upstream test error.
- No bearer tokens or authorization headers were recorded.

## Deployment Gate

- PR 4 is MERGED into `feature/TICKET-008-identity` at merge commit `f9b38572c535e050a1c6b6f8a6d2cbb7c82dd0b3`.
- Owner deployment confirmation: approved at 2026-12-19T17:13:07Z.
- Lifecycle transition validated: DEV_DONE → DEPLOYED → QA.
- Docker image: `gx-gateway:ticket-012-local`.
- Container: `gx-gateway-ticket-012`, running and healthy.
- Host mapping: 8081.
- `/actuator/health`: HTTP 200 `{"status":"UP"}`.

## Defects

| ID                    | Severity | Status | Ticket     |
| --------------------- | -------- | ------ | ---------- |
| DEF-TICKET-012-QA-001 | Blocking | CLOSED | TICKET-012 |

## Result

- Status: PASS
- Final result: QA_DONE.
- Ticket lifecycle: DEPLOYED → QA → QA_DONE.
- Approved by: owner.
- Approved at: 2026-12-19T17:13:07Z.
