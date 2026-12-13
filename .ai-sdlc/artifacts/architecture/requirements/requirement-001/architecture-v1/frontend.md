# Frontend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

The `gx-bank-ui` React/Vite application provides the public home page and displays the approved GX Bank message.

## Repository and Package Identity

- Repository: `gx-bank-ui`
- npm package: `gx-bank-ui`
- Runtime: browser-only
- Production server: Nginx
- Host port: 5173

## React and Vite Structure

- Home route at `/`.
- Public dashboard component.
- Gateway API client module.
- Loading and API-error states.

## Routes and Screens

- `/`: anonymous public dashboard.

## Gateway API Integration

The frontend calls:

```text
GET /api/public/dashboard-message
```

through `gx-gateway` on host port 8080. The rendered text must be `Hello, this is GX Bank`.

## CORS

Allow browser requests only from approved origins, including `http://localhost:5173` locally. The deployed frontend origin is environment-specific and must be configured in `gx-infra/.env.example`.

Only `GET` and `OPTIONS` are allowed for the public API.

## OIDC Authorization Code Flow with PKCE

No PKCE login is required on the public home route. PKCE remains available for future protected frontend routes. Keycloak is deferred for requirement-001.

## State and Error Handling

- Loading state while the API responds.
- Render an API error state for HTTP 503.
- Unknown Gateway routes are not rendered as application content.
- No client-side fallback that silently replaces the owner-approved text.
- Do not cache the public message.

## Testing Strategy

- React component tests: `npm test`
- Playwright end-to-end tests: `npm run test:e2e`
- Verify anonymous access and exact displayed text.
- Verify public API delivery through `gx-gateway`.
- Verify CORS origin and allowed methods.

## Runtime and Build Constraints

- TypeScript
- Node.js 20.11.1
- npm 10.2.4
- React
- Vite
- Playwright
- Nginx for production static serving

## Risks

- Browser direct-to-backend requests must be avoided.
- The public route must remain usable when no authenticated session exists.
- Environment-specific Gateway and CORS configuration must be reproducible.

## Open Questions

None for architecture-v1.
