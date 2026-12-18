# Backend Architecture

- Requirement ID: requirement-002
- Architecture Version: architecture-v1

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
- Existing frontend calls remain through `http://127.0.0.1:8081` host or the exact approved Gateway origin.
- Protected route definitions must require a valid bearer token.
- Missing, expired, malformed, invalid-signature, wrong-issuer/audience, or revoked tokens must fail with sanitized HTTP 401/403 responses.
- Gateway forwards `X-Request-ID` unchanged and adds it to error responses.
- Direct backend host publication remains disabled.

## Authentication and Authorization

- Flow: OIDC Authorization Code Flow with PKCE in `gx-bank-ui`.
- Keycloak is the issuer and identity authority.
- Browser client is public and must not contain a client secret.
- Backend/Gateway validates tokens locally using approved issuer/JWK configuration.
- Required validation: issuer, audience/client context, signature, expiry, and not-before claims; no trust from an unsigned or unverified token.
- Logout ends the browser and Keycloak session; backend access is denied once no valid token remains.
- Invalid credential, duplicate-email, and token failures must not expose stack traces or secrets.

## Database Ownership

- `gx-identity-server`/Keycloak owns MySQL `8.0.44` identity data only.
- `gx-api-*` databases remain service-owned and cannot access the Keycloak database.
- No REST endpoint exposes direct Keycloak database records.

## Cross-Service Communication

- Browser to identity: OIDC authorization, token, registration, and logout endpoints.
- Browser to Gateway: REST/JSON and bearer token headers.
- Gateway to backend: internal Compose routing and forwarded correlation fields.
- Keycloak to MySQL: JDBC over the dedicated Compose network.

## Testing Strategy

- Unit test issuer/audience/signature/expiry policy and missing/invalid bearer handling.
- Integration test public and protected route behavior with local Keycloak/MySQL.
- Contract test unchanged existing OpenAPI operations and generated model compatibility.
- Test registration, duplicate email, invalid/mismatched password, login, PKCE, and logout.
- Test restart/persistence in MySQL and realm/theme reconciliation.

## Dependency Compatibility

- Java `17.0.17`, Zulu; Spring Boot `3.5.7`; Spring Cloud `2025.0.1`; Maven `3.8.8`.
- Spring Cloud Gateway enabled.
- OpenAPI Generator Java `7.16.0` remains the contract-generation constraint where generated interfaces are used.
- Keycloak `26.0.5` and MySQL `8.0.44` remain exact.
- Exact realm, issuer, client, and URI values are blocking until owner clarification.

## Risks

- `401` versus `403` semantics must remain consistent across Gateway and backend.
- JWK/issuer configuration drift may block valid tokens.
- Logout without clearing in-memory browser state could leave protected UI navigation until token expiry unless frontend logout state is explicit.

## Open Questions

- Q-002-002: exact public client ID and valid redirect/logout URIs.
- Q-002-003: exact issuer base URL.
- Q-002-006: which existing or future protected routes are in requirement-002 scope; no protected route signatures are specified in the approved requirement draft.
