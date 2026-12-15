# Frontend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

Update `gx-bank-ui` so the `/` home page is publicly accessible and displays `Hello, this is GX Bank` after loading the value through the backend REST/JSON operation.

## React and Vite Structure

Use the existing React and Vite application structure. Keep Gateway API calls in an API/service module. UI components consume typed application state rather than duplicating contract models or operation names.

Before build, extract the OpenAPI contract from `com.gx:gx-lib-api-account:1.0.0` and generate the approved TypeScript-Axios SDK under the existing generated-code location. Generated SDK files remain build outputs and must not be committed.

## Routes and Screens

- Public route: `/`
- The home page requests `getDashboardMessage` through `gx-gateway`.
- Render the exact `message` value in a visible dashboard presentation area.
- No login or authentication redirect is required.

## Gateway API Integration

Use `VITE_GATEWAY_BASE_URL` for the environment-specific Gateway origin. Add `X-Request-ID` to browser API calls. Do not call `gx-api-account` directly. Follow Gateway-returned CORS and request-ID behavior.

## OIDC Authorization Code Flow with PKCE

No PKCE or login is required for this public route. Existing protected authentication behavior must not be applied to `/` or the public dashboard operation.

## State and Error Handling

- Loading state: show a neutral loading indicator while the request is pending.
- Success state: render the exact contract-provided message.
- `503` or unavailable state: display an explicit service-unavailable state.
- Unknown HTTP or contract mismatch: display an explicit unavailable state without exposing secrets or full response bodies.

## Testing Strategy

- Component test for exact `Hello, this is GX Bank` rendering.
- Playwright test for public `/` loading without authentication.
- Playwright or integration test verifying generated SDK request reaches the public operation through Gateway.
- Loading and unavailable-service UI tests.

## Runtime and Build Constraints

- TypeScript and React with Vite.
- Node.js and npm versions are governed by `.ai-sdlc/config/constraints.yaml`.
- Playwright is the browser testing framework.
- Contract SDK generation must succeed before build.

## Risks

- Browser CORS policy may block the public request.
- SDK generation or contract version mismatch may prevent compilation.
- Runtime config could make the text dynamic if introduced contrary to the requirement.

## Open Questions

No unresolved requirement questions remain.
