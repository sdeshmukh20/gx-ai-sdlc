# Frontend Architecture

- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Status: approved
- Approved By: owner
- Approved At: "2026-12-20T09:13:42Z"

## Scope

Provide a real role-aware React/Vite banking experience with Dashboard, Accounts, and Beneficiaries navigation. Preserve the approved PKCE and Gateway integration baseline.

## React and Vite Structure

- TypeScript, React, Vite, Node.js `20.11.1`, npm `10.2.4`.
- Tailwind CSS `3.4.17` for application styling.
- Playwright is required for browser integration tests.
- API calls are isolated in generated-SDK/service modules and sent only through `gx-gateway`.
- UI components derive navigation and available actions from one authoritative authenticated role state.
- Use accessible responsive components and the reviewed visual direction consistently across Dashboard, Accounts, and Beneficiaries.

## Role Screens

- `CUSTOMER` navigation exposes Dashboard, Accounts, Add Beneficiary, and View Beneficiaries.
- Customer Dashboard summarizes or links only the authenticated customer's accounts and beneficiaries; it must not reveal cross-owner data.
- `ADMIN` navigation exposes Dashboard and Accounts account-creation operations.
- The Admin Dashboard is role-aware and provides administrative account-management context only.
- An identity cannot receive ADMIN and CUSTOMER navigation or actions simultaneously.
- An Admin identity must not receive customer account-owner screens merely because it has bearer authentication.
- Anonymous users cannot see account or beneficiary data and must authenticate through the approved OIDC flow.

## Dashboard

- A CUSTOMER Dashboard presents account and beneficiary entry points plus only owner-safe summary data returned by approved contracts.
- An ADMIN Dashboard presents account administration entry points and registered-customer account creation workflow; it does not show customer-owned account or beneficiary records automatically.
- Loading, unavailable, forbidden, and unknown-route states are explicit and consistent with the reviewed visual direction.

## Account Screens

- Customer Accounts presents only records returned for the authenticated subject.
- Account values include a 12-digit account number, active/frozen status, currency, and balance when returned by contract.
- Admin account creation collects the selected registered customer, audit reason/context required by the approved contract, and an INR-only account policy.
- UI sends no claimed customer role or alternate currency; currency is fixed to INR by the application contract/configuration.
- Newly created accounts display INR 10000 and `ACTIVE` status after successful creation.

## Beneficiary Screens

- Add Beneficiary captures beneficiary name, account holder name, account number, IFSC, and nickname.
- View Beneficiaries lists only the authenticated customer's beneficiaries.
- Edit and delete controls are not implemented.
- External beneficiary and transfer/payment controls are not implemented.
- Account-number and IFSC validation feedback is sanitized and field-specific where contract validation permits.

## Gateway and OIDC Integration

- Browser requests use `VITE_GATEWAY_BASE_URL` and Spring Cloud Gateway.
- Requests include the OIDC bearer token and `X-Request-ID`.
- No direct backend REST or Keycloak business API calls are made from React.
- Keycloak registration/login/logout continues to use realm `gxbank`, public client `gxweb`, and PKCE from requirement-002.
- No localStorage bearer-token storage is introduced without a separate approved security design.

## Centralized State and Error Handling

- Explicit states include anonymous, authentication, ADMIN, CUSTOMER, Dashboard, loading, unavailable-service, forbidden, validation, conflict, missing, and unknown-route.
- All API failures read the reusable contract `ErrorResponse` fields: `code`, `message`, optional `field`, and `requestId`.
- 400/422 displays field or validation guidance without exposing server internals.
- 401 initiates or preserves the approved signed-out/login state.
- 403 displays a role/ownership-safe denial without resource details.
- 404 displays a missing-safe state.
- 409 displays stable conflict guidance.
- 500 displays a generic sanitized failure and may show `requestId` as support context.
- Correlation `X-Request-ID` is created or reused for every API call and reflected in support diagnostics when returned by the backend.
- UI must never expose stable internal stack details or personal account/beneficiary data in error banners.

## Generated SDK

- Extract account OpenAPI YAML from `com.gx:gx-lib-api-account:<approved requirement-specific contract version>`.
- Generate TypeScript-Axios code under `src/api/generated/` only during build workflows.
- Do not commit generated SDK files or handwrite duplicate operation types or `ErrorResponse` types.
- A contract-generation or compilation failure blocks frontend build.

## Testing Strategy

- Playwright tests for role-aware CUSTOMER and ADMIN Dashboards, CUSTOMER account view isolation, and ADMIN account creation.
- Playwright tests for beneficiary add/view field capture and cross-customer isolation.
- Component tests for role-derived navigation, INR-only display, loading, unavailable, 403, 404, 409/422, and generic 500 states.
- Test centralized parsing of `ErrorResponse` and optional field-specific validation.
- Test that edit/delete, external beneficiary, and transfer UI are absent.
- Test PKCE login and role transitions do not expose customer data to ADMIN navigation.
- Verify mobile and desktop usability and request-ID propagation.

## Runtime Constraints

- Approved frontend runtime and tool versions remain exact: TypeScript, React, Vite, Node.js `20.11.1`, npm `10.2.4`, Playwright, Tailwind `3.4.17`.
- Frontend host port remains `5173`; no new frontend port is introduced.
- The frontend uses the approved Gateway host `8081` for local browser routing.

## Risks

- Frontend role state is not an authorization boundary; every banking API still validates bearer role and subject ownership.
- Stale role claims can retain UI controls after role changes; logout/login refresh must reconcile role state.
- A role-aware UI must not infer customer ownership from labels or account fields instead of authenticated subject identity.
- Centralized error handling must not expose backend details or turn support IDs into a personal-data log source.
