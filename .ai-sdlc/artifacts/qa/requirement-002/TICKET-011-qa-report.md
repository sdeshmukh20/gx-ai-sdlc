# QA Report

## Ticket

- Requirement: requirement-002
- Ticket: TICKET-011
- TDD: TDD-004
- QA Specialist: FE_QA
- Lifecycle Status Before QA: DEPLOYED
- Lifecycle Status After QA: QA_DONE

## Scope

- gx-bank-ui OIDC PKCE browser authentication
- Sign-in, register, reload, logout control visibility and state behavior
- Dashboard loading, success, unavailable, and unknown-route states
- Mobile/desktop layout overflow
- Docker deployment health and exact configuration hash

## Environment

- Docker context: colima
- Docker Engine: 27.4.0
- Docker CLI: 29.1.1
- Docker Compose: 2.39.2
- Node: 20.11.1
- npm: 10.2.4
- React: 18.3.1
- Vite: 5.4.21
- Tailwind: 3.4.17
- Browser: Playwright Chromium Desktop
- Frontend: http://localhost:5173
- Issuer: http://localhost:8180/realms/gxbank
- Configuration hash: 5cf69b8238fc694824b3e662c63eab656a72581fcab3ed56ed033b31ff047664
- Gateway/backend: stopped; direct protected Gateway verification not executed

## Test Summary

| Suite | Executed | Passed | Failed | Blocked |
| ----- | -------: | -----: | -----: | ------: |
| Vitest component/unit | 2 files | 6 | 0 | 0 |
| Production build | 1 | 1 | 0 | 0 |
| ESLint | 1 | 0 errors; 3 warnings | 0 | 0 |
| Playwright | 7 | 7 | 0 | 0 |
| Docker health/root/issuer | 3 checks | 3 | 0 | 0 |

## Unit Tests

- 6 Vitest tests passed across 2 files.

## Integration Tests

- Docker container gx-bank-ui-ticket-011 is running and healthy on host port 5173.
- Frontend root returned HTTP 200.
- OIDC issuer discovery returned HTTP 200.
- Container/image were preserved; no dependencies or unrelated services were started.

## Contract Tests

- No GX REST contract change is in scope for TICKET-011.
- Existing generated-SDK build/prebuild completed successfully.

## Playwright Tests

- Desktop Sign-in authorization used gxweb and S256 with http://localhost:5173/ redirect.
- Registration continuation used gxweb and S256.
- Identity errors were sanitized and unknown routes were explicit.
- Mobile 375x812 layout had no horizontal overflow.
- Anonymous dashboard exact text and Gateway-only request behavior passed through routed browser verification.
- Explicit 503 unavailable state and support request ID passed.
- Loading state passed.

## Local Deployment Validation

- PR 3 merge commit 9bf2762a4ab3d6d9e819ebd12b70de21b322047d verified on feature/TICKET-008-identity.
- Epic branch worktree was clean before deployment.
- Image gx-bank-ui:ticket-011-local built successfully.
- Container 064ccedf4852 and image 4732b2cc14ab561f9c2663a257847dabf3879aa504062628f4f0638f5c6f82e8 verified.
- Container health: healthy.
- Host/container port: 5173/5173.

## Security Validation

- Browser PKCE challenge method S256 passed.
- Browser secret is absent from TICKET-011 scope and evidence.
- Identity error text does not expose server details.
- Gateway/backend direct calls were not used in browser QA.

## Defects

| ID | Severity | Status | Ticket |
| --- | -------- | ------ | ------ |
| None | - | - | TICKET-011 |

## Result

- Status: passed
- Approved by: owner deployment confirmation; QA execution complete
- Approved at: 2026-12-19T16:30:51.722Z
