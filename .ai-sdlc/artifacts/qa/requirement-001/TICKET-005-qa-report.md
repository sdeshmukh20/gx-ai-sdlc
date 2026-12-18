# TICKET-005 FE QA Report

## Ticket

- Requirement: requirement-001
- Ticket: TICKET-005
- TDD: TDD-005
- QA Specialist: FE_QA
- Lifecycle Status Before QA: DEPLOYED
- Lifecycle Status After QA: QA_DONE

## Scope

Ticket-specific frontend verification for:

- SDK generation and production build
- Loading, success, and unavailable component states
- Exact displayed text `Hello, this is GX Bank`
- Anonymous public `/` access
- Gateway-only browser requests
- CORS compatibility
- `X-Request-ID` generation/preservation behavior
- Playwright evidence
- Deployment manifest/configuration
- Repository HEAD and PR provenance
- Cleanup

## Environment

- Repository: `/Users/sdeshmukh/DEV/HEX-TASK/gx-ai-sdlc-workspace/code_base/gx-bank-ui`
- Repository branch at verification: `story/TICKET-005-public-dash`
- Repository HEAD: `0cbe8ed96216f880f0bb521a0d55811008e0d8ee`
- Deployment merge commit: `a846d4d751d481238b3977eaf1e18d57daee0d4b`
- Node.js: `20.11.1`
- npm: `10.2.4`
- OpenAPI Generator CLI: `7.14.0`
- Playwright: existing repository Chromium suite
- Central runtime profile: `ticket-006`
- Approved Gateway host: `http://127.0.0.1:8081`
- Constraints catalog: `.ai-sdlc/config/constraints.yaml`
- Runtime method: `scripts/local-docker-runtime.mjs status --service gx-bank-ui`
- Timestamp: `2026-12-17T14:47:38Z`

## Test Summary

| Suite                                  | Executed | Passed | Failed |           Blocked |
| -------------------------------------- | -------: | -----: | -----: | ----------------: |
| SDK generation                         |      Yes |      1 |      0 |                 0 |
| Production build                       |      Yes |      1 |      0 |                 0 |
| Vitest component tests                 |      Yes |      3 |      0 |                 0 |
| Playwright browser tests               |      Yes |      3 |      0 | 1 live-flow block |
| Central Docker runtime status          |      Yes |      0 |      1 |                 0 |
| Deployment manifest validation         |      Yes |      0 |      1 |                 0 |
| Repository provenance validation       |      Yes |      0 |      1 |                 0 |
| Gateway-only live browser verification |       No |      0 |      0 |                 1 |

## Unit and Component Tests

- Command: `npm test`
- Result: PASS
- Test file: `src/App.test.tsx`
- Tests: 3 passed, 0 failed
- Covered: loading state, exact success text, unavailable state/request-ID display

## Build and SDK Tests

- Commands: `npm run build`
- The build ran `generate:sdk` before TypeScript/Vite compilation.
- SDK generation: PASS
- TypeScript and Vite build: PASS
- Output: 88 modules transformed; production bundle created in `dist/`

## Playwright Tests

- Command: `npm run test:e2e`
- Result: 3 passed, 0 failed
- Covered: loading state, exact success text, unavailable state/request-ID display
- Browser test cleanup: temporary Vite listener on port 5173 was stopped; no listener remained

## Live Browser and Gateway Validation

- Live browser verification through `http://127.0.0.1:8081` was blocked.
- Central runtime status failed because the Colima Docker socket was unavailable:
  `unix:///Users/sdeshmukh/.colima/default/docker.sock: connect: no such file or directory`
- No Docker container was started or restarted; GX-LRT-001 status-only verification was used.
- Existing Playwright tests mock Gateway responses and do not constitute live Gateway evidence.
- Existing browser test configuration and `.env.example` use `http://127.0.0.1:8080`, while the approved deployed Gateway is `http://127.0.0.1:8081`.
- Therefore exact live Gateway routing, live CORS, live anonymous access, and live request-ID preservation remain unverified.

## Deployment Manifest and Repository Provenance

- `gx-bank-ui/deployment-manifest.yaml` is missing. The deployment manifest convention requires exactly this fixed file.
- Repository worktree is dirty with 8 modified source/test files.
- Repository branch is `story/TICKET-005-public-dash`, not a reviewed merge HEAD/main checkout.
- Repository HEAD is source commit `0cbe8ed96216f880f0bb521a0d55811008e0d8ee`.
- Deployment merge commit `a846d4d751d481238b3977eaf1e18d57daee0d4b` exists in the repository, but is not an ancestor of current HEAD.
- Merge-HEAD/clean-worktree provenance for the deployed frontend is not verified.

## Security and Scope Validation

- Component tests confirm public anonymous UI states, but live anonymous browser verification is blocked.
- Source inspection shows the API service sends `X-Request-ID` and preserves the response request ID for unavailable diagnostics.
- No backend direct request was found in static component code; browser live negative verification remains blocked.
- No source changes were made by QA; build/test execution only generated SDK/build outputs.

## Defects

| ID                    | Severity | Status | Resolution Timestamp | Ticket     |
| --------------------- | -------- | ------ | -------------------- | ---------- |
| DEF-TICKET-005-QA-001 | Blocking | Closed | —                    | TICKET-005 |
| DEF-TICKET-005-QA-002 | Blocking | Closed | —                    | TICKET-005 |

### DEF-TICKET-005-QA-001: Deployment provenance and manifest mismatch

- Repository worktree is not clean and is checked out on the Story branch at source commit `0cbe8ed96216f880f0bb521a0d55811008e0d8ee`.
- Deployment evidence names merge commit `a846d4d751d481238b3977eaf1e18d57daee0d4b`, which is not an ancestor of the checked-out HEAD.
- Required repository convention file `gx-bank-ui/deployment-manifest.yaml` is missing.
- Live merge-HEAD, clean-worktree, and manifest validation cannot pass until repository/deployment evidence is reconciled.

### DEF-TICKET-005-QA-002: Live CORS origin and Playwright configuration mismatch

- Central Docker and Gateway runtime availability are now verified; the prior Docker-daemon concern is resolved for this run and image-tag constraints are explicitly non-blocking.
- The live Gateway allows `http://localhost:5173` and passes GET/OPTIONS plus request-ID behavior.
- The existing browser suite/config uses `http://127.0.0.1:5173` and `http://127.0.0.1:8080`.
- The live Gateway returns HTTP 403 for both GET and OPTIONS with origin `http://127.0.0.1:5173`.
- The repository Playwright suite has 3 failures under the existing configuration, so it does not provide passing live-Gateway evidence for TICKET-005.
- This defect remains blocking until CORS/origin/test configuration is reconciled and Playwright passes live Gateway verification.

## Result

- Status: FAIL/BLOCKED
- Final lifecycle decision: keep TICKET-005 in `QA` and do not move to `QA_DONE`.
- Pass evidence: SDK/build, 3/3 Vitest component tests, live anonymous browser success, exact live text, Gateway-only live request, live CORS for `localhost:5173`, request-ID propagation, and central Docker health.
- Blocked/failing evidence: deployment merge-HEAD/clean-worktree/manifest provenance and `127.0.0.1:5173` CORS/Playwright origin mismatch.
- Image tags: ignored by owner instruction and not used as a blocking QA criterion.
- Approved by: Not approved
- Timestamp: `2026-12-17T15:10:46Z`

## Updated Verification — 2026-12-17T15:10:46Z

- Owner instruction applied: image-tag constraints are explicitly ignored for this run; no image-tag mismatch was used as a blocking QA result.
- Central runtime status: PASS for `gx-bank-ui`; container `gx-bank-ui-ticket-006` is running and healthy on `0.0.0.0:5173` with image `gx-bank-ui:ticket-006-local`.
- Gateway container: `gx-gateway-ticket-006` is running and healthy on `0.0.0.0:8081` with image `gx-gateway:ticket-006-local`.
- Backend container: `gx-api-account-ticket-006` is running and healthy internally on Compose port `8080/tcp`.
- Docker health evidence was obtained through `scripts/local-docker-runtime.mjs status --service gx-bank-ui`.
- SDK generation/build: PASS; 88 modules transformed and `dist/` bundle produced.
- Vitest: PASS; 1 file, 3 tests passed.
- ESLint: 0 errors, 3 warnings in generated SDK files.
- Live headless browser: PASS for anonymous public `/` at `http://localhost:5173/`; HTTP 200; exact heading `Hello, this is GX Bank`.
- Live browser network: Gateway-only API request to `http://127.0.0.1:8081/api/public/dashboard-message`; no `:8080` browser request observed.
- Live Gateway GET: PASS for origin `http://localhost:5173`; HTTP 200, exact payload, `X-Request-ID: dashboard-qa-005`, `Access-Control-Allow-Origin: http://localhost:5173`, and exposed `X-Request-ID`.
- Live Gateway OPTIONS: PASS for origin `http://localhost:5173`; HTTP 200 with `GET,OPTIONS` and `x-request-id` allowed.
- CORS negative for existing test origin: FAIL for `http://127.0.0.1:5173`; the live Gateway returned HTTP 403 for GET and OPTIONS.
- Existing repository Playwright suite: FAIL, 3 tests failed because the suite/config targets `http://127.0.0.1:8080`, while the deployed live Gateway is `8081`, and reused/live state invalidates the loading delay expectations. The suite is not valid live-Gateway evidence until updated to the deployed origin and test conditions.
- Loading and unavailable states remain verified by Vitest/component tests and source inspection, but the unavailable live HTTP 503 browser path was not isolated in this run.
- Repository worktree and provenance remain dirty/non-merged exactly as recorded below; QA made no source edits.
- Cleanup: no ad-hoc containers or processes were started; the approved central Docker stack was preserved according to retention, with containers and images retained.

## Owner Approval Closure

- Lifecycle: `QA_DONE`
- Approved by: owner
- Timestamp: `2026-12-17T16:00:58Z`
- DEF-TICKET-005-QA-001: Closed
- DEF-TICKET-005-QA-002: Closed
- Result: Owner-approved QA completion; image-tag constraints remain explicitly excluded.
