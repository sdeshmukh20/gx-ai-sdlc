# Backend Architecture

- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Reopened from: architecture-v2

## Scope

Add OIDC bearer-token validation to protected GX routes, keep public routes explicitly public, and preserve REST/JSON boundaries through Spring Cloud Gateway and `gx-api-*` services.

## Services

- `gx-gateway`: browser-facing entry point, route selection, CORS ownership, and bearer/protected-route policy integration.
- `gx-api-account`: existing account REST service; public dashboard behavior remains public unless explicitly protected by a later approved route change.
- `gx-api-*`: future services apply the same OIDC bearer validation pattern.
- `gx-identity-server`: identity authority only; it exposes no GX REST business APIs.

## REST API Boundaries

- No identity REST operations are added to shared GX API contracts by this architecture.
- Keycloak registration/login/logout are browser/identity-protocol operations handled by Keycloak, not handwritten `gx-api-*` operations.
- Protected operations remain OpenAPI-contract-owned; no duplicate operation or DTO model is introduced.
- Public `gx-api-*` routes remain explicitly public.

## Spring Cloud Gateway

- Gateway owns CORS and routes browser traffic to backend services using container service names.
- Existing frontend calls remain through the approved Gateway origin.
- CORS allows the owner-preferred Vite origin `http://localhost:5173` if approved as the active local frontend origin.
- Protected route definitions must require a valid bearer token.
- Missing, expired, malformed, invalid-signature, wrong-issuer/audience, or revoked tokens must fail with sanitized HTTP 401/403 responses.
- Gateway forwards `X-Request-ID` unchanged and adds it to error responses.
- Direct backend host publication remains disabled.

## Authentication and Authorization

- Flow: OIDC Authorization Code Flow with PKCE in `gx-bank-ui`.
- Issuer realm: `gxbank`.
- Public browser client: `gxweb`; no browser secret.
- Keycloak is the issuer and identity authority.
- Backend/Gateway validate issuer and JWK configuration using the exact approved browser issuer value.
- Required validation: issuer, audience/client context, signature, expiry, and not-before claims; no trust from an unsigned or unverified token.
- Logout ends the browser and Keycloak session; backend access is denied once no valid token remains.
- Invalid credential, duplicate-email, and token failures must not expose stack traces or secrets.

## Database Ownership

- `gx-identity-server`/Keycloak owns MySQL `8.0.44` identity data only.
- `gx-api-*` databases remain service-owned and cannot access the Keycloak database.
- No REST endpoint exposes direct Keycloak database records.
- Host access to the Keycloak MySQL service is infrastructure/debugging exposure only; it does not transfer database ownership.

## Cross-Service Communication

- Browser to identity: OIDC authorization, token, registration, and logout endpoints.
- Browser to Gateway: REST/JSON and bearer token headers.
- Gateway to backend: internal Compose routing and forwarded correlation fields.
- Keycloak to MySQL: JDBC over the dedicated Compose network.
- Host MySQL clients connect only through the explicit host mapping `3307:3306` after activation.

## Testing Strategy

- Unit test issuer/audience/signature/expiry policy and missing/invalid bearer handling.
- Integration test public and protected route behavior with local Keycloak/MySQL.
- Contract test unchanged existing OpenAPI operations and generated model compatibility.
- Test realm `gxbank`, public client `gxweb`, registration, duplicate email, invalid/mismatched password, login, PKCE, and logout.
- Test restart/persistence in MySQL and realm/theme reconciliation.
- Verify the MySQL host endpoint is reachable on `localhost:3307` and the container endpoint remains `gx-mysql-keycloak:3306` only after architecture approval and runtime activation.

## Dependency Compatibility

- Java `17.0.17`, Zulu; Spring Boot `3.5.7`; Spring Cloud `2025.0.1`; Maven `3.8.8`.
- Spring Cloud Gateway enabled.
- OpenAPI Generator Java `7.16.0` remains the contract-generation constraint where generated interfaces are used.
- Keycloak `26.0.5` and MySQL `8.0.44` remain exact.

## Risks

- `401` versus `403` semantics must remain consistent across Gateway and backend.
- JWK/issuer configuration drift may block valid tokens.
- Logout without clearing in-memory browser state could leave protected UI navigation until token expiry unless frontend logout state is explicit.
- Exact Keycloak issuer/host approval is required before deployment activation.
- Publishing MySQL increases host-side credential and network risk; local credentials must remain outside source control and host exposure must remain explicit.

## Open Questions

- Q-002-003: exact browser issuer URL and host port.
- Q-002-004: resolved for architecture-v3 as host port `3307` mapped to container port `3306`; approval and runtime activation remain required.
- Q-002-006: which existing or future protected routes are in requirement-002 scope; no protected route signatures are specified in the approved requirement draft.
