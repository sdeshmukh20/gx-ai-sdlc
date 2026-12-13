# Frontend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

A React/Vite browser application provides the public home page and displays the approved GX Bank message.

## React and Vite Structure

- Home route at `/`.
- Public dashboard component.
- API client module for Gateway communication.
- Loading and API-error states.

## Routes and Screens

- `/`: anonymous public dashboard.

## Gateway API Integration

The frontend calls:

```text
GET /api/public/dashboard-message
```

through Spring Cloud Gateway. The rendered text must be `Hello, this is GX Bank`.

## OIDC Authorization Code Flow with PKCE

No PKCE login is required on the public home route. PKCE remains available for future protected frontend routes.

## State and Error Handling

- Loading state while the API responds.
- User-visible error state if the public API is unavailable.
- No client-side fallback that silently replaces the owner-approved text.

## Testing Strategy

- React component tests.
- Playwright test for anonymous access.
- Playwright test for exact displayed message text.
- Gateway integration test for public API delivery.

## Runtime and Build Constraints

- TypeScript
- Node.js 20.11.1
- npm 10.2.4
- React
- Vite
- Playwright

## Risks

- Browser direct-to-backend requests must be avoided.
- Public route must remain usable when no authenticated session exists.

## Open Questions

None for architecture-v1.
