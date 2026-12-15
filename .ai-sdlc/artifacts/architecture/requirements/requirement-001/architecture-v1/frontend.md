# Frontend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

Implement the public home-page dashboard in `gx-bank-ui` using TypeScript, React, Vite, and Playwright. The page calls the public backend operation through `gx-gateway`, renders the exact API-returned message, and does not require login.

## React and Vite Structure

- Use the existing functional React component and hook structure.
- Place contract integration in an API/service module under `src/api` or `src/services`, not in unrelated UI components.
- Generate the TypeScript-Axios SDK from the exact `gx-lib-api-account` contract artifact.
- Write generated SDK output only to the conventional generated source location and do not commit generated files.
- Render the approved message in a dedicated home-page dashboard area.

Approved frontend constraints are TypeScript, React, Vite, Node.js `20.11.1`, npm `10.2.4`, Playwright, and OpenAPI Generator CLI `7.14.0`.

## Routes and Screens

- The home page is `/` and is publicly accessible.
- Loading state: show a non-blocking loading indication while the API request is pending.
- Success state: render the exact API-returned text `Hello, this is GX Bank`.
- Unavailable state: show a stable user-visible service unavailable or unknown-route state for Gateway/backend 503 and routing failures.
- Do not add protected account navigation or authentication prompts to the public home page.

## Gateway API Integration

- Configure `VITE_GATEWAY_BASE_URL` for the environment-specific Gateway base URL.
- Make all API calls through the generated SDK and Gateway only.
- Do not call `gx-api-account` directly or configure direct backend origins in the browser.
- Send `X-Request-ID` for every API call and receive the Gateway-returned request ID.
- Allow public `GET` and `OPTIONS` browser traffic only as approved by Gateway CORS.

## OIDC Authorization Code Flow with PKCE

- No OIDC login is required for this public home page.
- The architecture does not store bearer tokens for requirement-001.
- Future protected pages may use OIDC Authorization Code Flow with PKCE and Keycloak `26.0.5`.

## State and Error Handling

- Maintain loading, success, and unavailable states explicitly.
- Do not cache or persist the message for runtime updates.
- On API failure, display a stable unavailable state and preserve the returned `X-Request-ID` in support diagnostics where appropriate.
- Never log bearer tokens, secrets, full response payloads, or personal data.

## Testing Strategy

- Add React Testing Library or Vitest coverage for loading, success, and unavailable states.
- Add Playwright coverage for anonymous access to `/`, successful API rendering, exact text, and unavailable upstream behavior.
- Verify browser traffic uses only the Gateway base URL and public route behavior.
- Verify contract generation succeeds from the exact contract artifact version.

## Runtime and Build Constraints

- Node.js: `20.11.1`.
- npm: `10.2.4`.
- React with Vite and TypeScript.
- Playwright for browser integration tests.
- OpenAPI Generator CLI: `7.14.0`.
- The production build must fail for contract-generation or SDK compilation mismatch.

## Risks

- Frontend caching or local storage could make the message appear dynamic or stale.
- Direct backend URLs would bypass Gateway CORS and public security policy.
- Contract/SDK version drift could break home-page compilation or runtime parsing.
- Treating all HTTP failures as success could hide upstream outages.

## Open Questions

- None.
