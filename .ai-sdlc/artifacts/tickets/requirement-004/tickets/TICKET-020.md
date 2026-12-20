# TICKET-020: Implement Role-Aware Banking Frontend

- Ticket ID: TICKET-020
- Title: Implement Role-Aware Banking Frontend
- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Hierarchy Level: STORY
- Labels: FE, VALIDATION
- Primary Label: FE
- Parent Ticket: TICKET-014
- Epic: TICKET-014
- Repository/Target: gx-bank-ui
- Status: IN_PROGRESS
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-20T09:25:01Z
  - Is Label: false
- Assignment:
  - Specialist Agent: FE
  - Epic Branch: feature/TICKET-014-gx-bank-role-aware-accounts-and-beneficiaries
  - Story Branch: story/TICKET-020-banking-frontend
- Blocking Reason: cleared; TICKET-015 contract, TICKET-017 identity, TICKET-018 backend, and TICKET-019 Gateway are satisfied

## Requirement Traceability

- Requirement IDs: requirement-004
- Architecture decisions: architecture-v1 overview and frontend sections
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-004/architecture-v1/api-contract-impact.yaml`
- Contract artifact and version: `com.gx:gx-lib-api-account:1.0.0`

## Description

Implement role-aware React/Vite Dashboard, Accounts, and Beneficiaries screens using generated contract SDKs only through `gx-gateway`, with PKCE identity integration and centralized error/request-ID handling.

## Scope

### In Scope

- Customer Dashboard, Accounts view, Add Beneficiary, and View Beneficiaries.
- Admin Dashboard and account-creation workflow for selected registered customers.
- Role-derived navigation and no simultaneous ADMIN/CUSTOMER UI state.
- INR-only and 12-digit account display, active/frozen status, opening balance display when returned.
- Add/view beneficiary fields and absence of edit/delete/external/transfer controls.
- Generated TypeScript-Axios SDK build integration and centralized `ErrorResponse` parsing.
- Playwright/component tests and responsive accessible UI.

### Out of Scope

- Contract library source owned by TICKET-015.
- Backend/persistence implementation owned by TICKET-018.
- Gateway implementation owned by TICKET-019.
- Realm implementation owned by TICKET-017.
- Direct backend or identity business API calls.
- localStorage bearer tokens or alternate security design.

## API and Contract Details

- Calls `POST/GET /api/accounts` and `POST/GET /api/beneficiaries` only through Gateway.
- Uses generated SDK only; no hand-written duplicate operations or `ErrorResponse` types.
- Every API call sends bearer token and creates/reuses `X-Request-ID`.

## Implementation Tasks

- [ ] Add generated SDK extraction/build integration for contract coordinate 1.0.0.
- [ ] Implement authoritative role-derived navigation and ADMIN/CUSTOMER screens.
- [ ] Implement customer account isolation and admin account creation with synthetic selected-customer context.
- [ ] Implement beneficiary add/view fields and reject edit/delete/external/transfer UI.
- [ ] Implement centralized loading, unavailable, forbidden, validation, conflict, missing, 500, PKCE, and unknown-route states.
- [ ] Add component and Playwright tests for role, ownership, INR, field, correlation, and negative states.

## Prerequisites

- TICKET-015 approved with contract available.
- TICKET-017 DEPLOYED for role-aware identity state.
- TICKET-018 DEPLOYED for backend usability.
- TICKET-019 DEPLOYED for Gateway browser routing.
- Exact Node.js `20.11.1`, npm `10.2.4`, React/Vite/TypeScript, Tailwind `3.4.17`, Playwright constraints.
- `gx-bank-ui` on `main` and clean before development.

## Configuration or Test Data

- Target: React/Vite source, generated SDK build output, Tailwind styles, Playwright/component tests.
- `VITE_GATEWAY_BASE_URL=http://localhost:8081` approved local binding context.
- Synthetic identities/roles/accounts/beneficiaries only.
- No real bearer tokens, personal data, or localStorage bearer-token storage.

## Dependencies

- Blocking:
  - TICKET-015 contract artifact available
  - TICKET-017 DEPLOYED
  - TICKET-018 DEPLOYED
  - TICKET-019 DEPLOYED
- TICKET-014 is hierarchy-only.
- Repository cycle: acyclic.

## Acceptance Criteria

- [ ] TICKET-020 is a direct Story child of TICKET-014 and targets only `gx-bank-ui`.
- [ ] CUSTOMER/ADMIN dashboards, account and beneficiary screens match architecture-v1 and hide cross-role controls.
- [ ] Generated SDK build, API calls, PKCE, Gateway-only routing, request-ID, and centralized errors pass tests.
- [ ] Edit/delete, external beneficiary, transfer/payment controls are absent.
- [ ] Mobile/desktop, loading/unavailable/403/404/409/422/500 states are observable and sanitized.
- [ ] TDD-007 maps exactly to TICKET-020.

## Verification

- Build command: `npm ci --ignore-scripts && npm run build` in `gx-bank-ui` after approval.
- Test command: Playwright and component tests for role/navigation/ownership/errors/absence cases.
- Deployment/health command: separate local deployment lifecycle after implementation.
- TDD Endpoint Curl Verification: not applicable for frontend source changes; TDD-007 documents browser verification.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-004/TICKET-020-evidence.md`

## Definition of Done

- [ ] Role-aware Dashboard/Accounts/Beneficiaries UI complete.
- [ ] Generated SDK and gateway-only API integration pass build/tests.
- [ ] Negative, cross-role, and sanitized error states pass or are blocked with evidence.
- [ ] Traceability and TDD mapping are complete.

## TDD Mapping

- TDD ID: TDD-007
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-004/tdds/TDD-007.md`
