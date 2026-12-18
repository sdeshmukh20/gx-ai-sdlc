# Frontend Architecture

- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Reopened from: architecture-v2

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
- Realm: `gxbank`.
- Public browser client: `gxweb`.
- Successful registration redirects or displays a continuation to the Keycloak login page; it does not require an automatically authenticated session.
- Post-login redirect preference: `http://localhost:5173` plus the explicitly approved post-login route, with `/` as the conservative existing dashboard route.
- Post-logout redirect preference: `http://localhost:5173` plus the explicitly approved post-logout route, with `/` as the conservative existing frontend route.
- Exact route suffixes and exact issuer host remain implementation approval items; no additional route is invented beyond `/`.

## Gateway API Integration

- Browser API traffic uses the approved Gateway base URL.
- Gateway owns CORS and allows the Vite origin preference `http://localhost:5173` for local activation.
- Protected API calls include the validated bearer token and `X-Request-ID`.
- No direct backend or Keycloak REST business calls from browser code except approved OIDC protocol endpoints.
- Loading, unavailable-service, and unknown-route states remain explicit.

## OIDC Authorization Code Flow with PKCE

- Authorization Code Flow with PKCE is mandatory.
- Generate/verifier and challenge values in the browser as required by PKCE.
- Do not store a client secret in browser code or environment files.
- Bearer tokens are not stored in localStorage; implementation must use the approved secure browser auth approach and minimize XSS exposure.
- Browser auth configuration includes issuer `gxbank`, realm, public client `gxweb`, redirect URI, and logout URI.
- Successful registration continues to the Keycloak login page.

## State and Error Handling

- Separate anonymous, authentication-in-progress, authenticated, and logout-in-progress states.
- Registration validation feedback must be clear and sanitized.
- Duplicate email and mismatched/invalid password messages must not expose internals.
- Expired, missing, or invalid tokens lead to login or an explicit signed-out state rather than protected-data fallback.
- Show loading and error recovery states without rendering raw identity responses.

## Testing Strategy

- Playwright desktop/mobile registration, login, logout, and protected-route browser flows.
- PKCE redirect/code exchange test against the approved Keycloak issuer.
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
- No frontend change is required for the MySQL host-port reopening.

## Risks

- Incomplete redirect/logout configuration may create authentication loops.
- PKCE browser-state storage and token expiry behavior need implementation-level security verification.
- Duplicate design-token copies can drift without an enforced synchronization test.
- Exact issuer host approval is required before browser configuration activation.

## Open Questions

- Q-002-003: exact issuer URL and host port.
- Q-002-004: MySQL host publication is infrastructure-only and resolved for architecture-v3 as `3307:3306`; no frontend property is required.
- Q-002-006: exact protected routes in scope, if any, for bearer-token Playwright verification.
