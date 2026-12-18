# Frontend Architecture

- Requirement ID: requirement-002
- Architecture Version: architecture-v1

## Scope

Integrate `gx-bank-ui` with Keycloak registration/login/logout and PKCE. Preserve the existing React dashboard and use Gateway-only REST communication.

## React and Vite Structure

- React, Vite, TypeScript; Node.js `20.11.1`; npm `10.2.4`.
- Tailwind CSS `3.4.17` for dashboard styling.
- Keep the identity theme separate in `gx-identity-server`; duplicate approved Tailwind configuration and design tokens in identity and frontend repositories.
- Do not introduce React components into FreeMarker Keycloak themes.
- Do not add a shared runtime CSS package.

## Routes and Screens

- Dashboard route remains `/`.
- Registration and login are Keycloak-hosted pages/flows, not React components.
- The frontend returns to an explicitly approved post-login redirect route after successful authorization.
- Logout starts through the frontend and redirects to an explicitly approved post-logout URI.
- Exact Keycloak realm/client/redirect/logout URIs and post-registration continuation URI are unresolved until owner clarification.

## Gateway API Integration

- Browser API traffic uses the approved Gateway base URL, `http://127.0.0.1:8081` for the deployed requirement-001 topology unless a requirement-002 owner-approved environment change supersedes it.
- Gateway owns CORS; frontend sends only approved origins.
- Protected API calls include the validated bearer token and `X-Request-ID`.
- No direct backend or Keycloak REST business calls from browser code except approved OIDC protocol endpoints.
- Loading, unavailable-service, and unknown-route states remain explicit.

## OIDC Authorization Code Flow with PKCE

- Authorization Code Flow with PKCE is mandatory.
- Generate/verifier and challenge values in the browser as required by PKCE.
- Do not store a client secret in browser code or environment files.
- Bearer tokens are not stored in localStorage; preferred browser state storage must be resolved in implementation security design without weakening XSS controls.
- Browser auth configuration includes exact issuer, realm, public client ID, redirect URI, and logout URI after owner clarification.
- Successful registration continues to login or an approved authenticated continuation.

## State and Error Handling

- Separate anonymous, authentication-in-progress, authenticated, and logout-in-progress states.
- Registration validation feedback must be clear and sanitized.
- Duplicate email and mismatched/invalid password messages must not expose internals.
- Expired, missing, or invalid tokens lead to login or an explicit signed-out state rather than protected-data fallback.
- Show loading and error recovery states without rendering raw identity responses.

## Testing Strategy

- Playwright desktop/mobile registration, login, logout, and protected-route browser flows.
- PKCE redirect/code exchange test against Keycloak.
- Duplicate-email and password-validation browser tests.
- Verify no layout overflow and usable controls at mobile and desktop viewports.
- Verify logout prevents subsequent protected access until re-login.
- Verify visual alignment between dashboard and Keycloak registration/login pages using duplicated token values.
- Verify `X-Request-ID` and trace propagation through browser/Gateway/backend traffic where enabled.

## Runtime and Build Constraints

- TypeScript, React, Vite.
- Node.js `20.11.1`, npm `10.2.4`, Playwright.
- Tailwind `3.4.17`.
- Use `.env.example` for approved non-secret property names; never commit browser secrets.

## Risks

- Incomplete redirect/logout configuration may create authentication loops.
- PKCE browser-state storage and token expiry behavior need implementation-level security verification.
- Duplicate design-token copies can drift without an enforced synchronization test.

## Open Questions

- Q-002-002: public client ID and redirect/logout URIs.
- Q-002-003: Keycloak browser issuer URL and host port.
- Q-002-005: exact post-registration continuation path.
