# TICKET-013 QA Report

## Ticket

- Requirement: requirement-002
- Ticket: TICKET-013
- TDD: TDD-006
- Architecture: architecture-v3
- QA Specialist: BE_QA
- Lifecycle Status Before QA: DEPLOYED
- Lifecycle Status After QA: QA_DONE

## Scope

Verified only `gx-api-account` bearer validation for TICKET-013. No contract, source, Dockerfile, dependency, infrastructure, identity, Gateway, frontend, Epic, TICKET-012, or TICKET-013 source changes were made during QA.

## Environment

- Docker context: colima
- Docker image: `gx-api-account:ticket-013-local`
- Docker container: `gx-api-account-ticket-013`
- Internal application port: `8080/tcp`
- Host publication: none
- Runtime configuration hash: `87564aeb9968db86c08e41903706f86b3c73ee0fb1808611b69e9aa9fbfbaa77`
- Java: `17.0.17` Zulu
- Maven: `3.8.8`
- Spring Boot: `3.5.7`
- Spring Cloud: `2025.0.1`
- Keycloak: `26.0.5`
- Issuer: `http://localhost:8180/realms/gxbank`
- JWKS: `http://localhost:8180/realms/gxbank/protocol/openid-connect/certs`
- Public-client audience: `gxweb`

## Deployment Provenance

- PR: https://github.com/sdeshmukh20/gx-api-account/pull/3
- PR state: MERGED
- Head: `story/TICKET-013-backend-oidc`
- Base: `feature/TICKET-008-identity`
- Merge commit: `fbd6034e9a381b270db18462498e3cd13af2e59e`
- Merge commit contained in `feature/TICKET-008-identity` and `origin/feature/TICKET-008-identity`
- Merge scope: Spring security configuration/filtering, request correlation, application OIDC properties, and integration tests only; no OpenAPI contract file changed

## Test Summary

| Suite                        | Executed | Passed | Failed | Blocked |
| ---------------------------- | -------: | -----: | -----: | ------: |
| Maven Surefire               |        8 |      8 |      0 |       0 |
| Public dashboard integration |        6 |      6 |      0 |       0 |
| Public dashboard controller  |        1 |      1 |      0 |       0 |
| Dashboard service            |        1 |      1 |      0 |       0 |

## Unit Tests

- `mvn clean test package` executed successfully.
- Surefire totals: 8 tests, 0 failures, 0 errors, 0 skipped.
- JAR: `target/gx-api-account-1.0.0.jar`, size `30314495` bytes.

## Integration Tests

- Public dashboard route is anonymous and preserves `X-Request-ID`.
- Protected account route rejects a missing bearer token.
- Missing `X-Request-ID` is generated and returned.
- Unsupported method and unknown route preserve correlation behavior.
- Contract operation path matches the unchanged generated interface path.

## Contract Tests

- Architecture-v3 API contract impact declares no OpenAPI operation or shared component change.
- TICKET-013 evidence and merge scope confirm no contract source/artifact change.
- Contract result: unchanged; no contract Ticket or contract implementation required.

## Local Deployment Validation

- Docker image exists as `gx-api-account:ticket-013-local`.
- Container `gx-api-account-ticket-013` is running and Docker health is `healthy`.
- Container health endpoint returned HTTP 200 with `{"status":"UP"}` on internal port `8080`.
- Container Docker port mapping is only `8080/tcp` with no host binding.
- Central runtime status reports the container running and healthy with the Ticket 013 image.
- Public route `GET /api/public/dashboard-message` returned HTTP 200 with the exact dashboard JSON and `X-Request-ID: qa-t013-public`.
- Protected route `GET /api/account/profile` with no bearer returned HTTP 401, exact JSON `{"error":"UNAUTHORIZED"}`, and `X-Request-ID: qa-t013-protected-401`.

## Security Validation

- Spring OIDC resource-server configuration uses issuer URI `http://localhost:8180/realms/gxbank`.
- JWKS set URI is `http://localhost:8180/realms/gxbank/protocol/openid-connect/certs`.
- Spring JWT default issuer validator covers issuer and JWK/signature validation.
- Explicit `aud` validator requires `gxweb`.
- Spring JWT validation covers expiry and not-before claims.
- Missing bearer is a sanitized HTTP 401 with no stack trace or secret data.
- Forbidden behavior is implemented as a sanitized HTTP 403 JSON response.
- Public dashboard route and `/api/public/**` remain explicitly public.
- Container log scan found no `Authorization`, `Bearer`, JWT/payload (`eyJ`), `token=`, `cookie`, or `JSESSIONID` log lines.
- Request-correlation filter logs only service, request ID, user ID, method, path, status, duration, and event metadata.

## Defects

| ID   | Severity | Status | Ticket |
| ---- | -------- | ------ | ------ |
| None | -        | -      | -      |

## Result

- Status: PASS
- Final result: QA_DONE
- Approved by: owner
- Approved at: 2026-12-19T17:42:43Z
