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

## API Contract Integration

The frontend consumes the same contract library used by the backend:

- Contract source: `gx-lib-api-account`
- OpenAPI specification: package resource from the Maven contract JAR or a versioned checked-out contract artifact
- HTTP client: generated TypeScript SDK
- Generated SDK must be based on the exact same specification version used by `gx-api-account`
- Handwritten HTTP calls must not duplicate generated operation or DTO contracts

The frontend build or dependency workflow must validate the selected contract artifact version and fail if generated API types differ from the contract.

## API Contract Build Integration

`gx-bank-ui` consumes exactly `com.gx:gx-lib-api-account:1.0.0` from GitHub Packages.

The frontend build workflow must:

1. Resolve the Maven JAR dependency.
2. Extract `openapi/gx-api-account.yaml`.
3. Generate a TypeScript-Axios SDK with OpenAPI Generator.
4. Write generated SDK sources to `src/api/generated/`.
5. Do not commit generated SDK sources.
6. Compile against the generated types before application compilation.
7. Fail the build if the contract is missing, invalid, or differs from `gx-api-account`'s pinned version.

Generated SDK operations and DTOs must be used by application API modules. Handwritten duplicate request or response models are prohibited.
