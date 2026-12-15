# Backend Architecture

- Requirement ID: requirement-001
- Architecture Version: architecture-v1

## Scope

Implement one public REST/JSON operation in `gx-api-account`, define it in `gx-lib-api-account`, route it through `gx-gateway`, and consume it from `gx-bank-ui`. The implementation returns a static value until redeployment; it does not require database persistence, configuration administration, or runtime updates.

## Services

- `gx-lib-api-account`: owns the OpenAPI source and packages generated contract resources for backend and frontend generation.
- `gx-api-account`: implements the generated API interface and returns the approved static message.
- `gx-gateway`: routes the public browser request to `gx-api-account`; no business logic is implemented in Gateway.

Runtime constraints are Java `17.0.17` Zulu, Spring Boot `3.5.7`, Spring Cloud `2025.0.1`, Maven `3.8.8`, and MySQL `8.0.44` where database topology is declared.

## REST API Boundaries

The canonical operation ID, HTTP method, path, request/response shape, and compatibility impact are defined in `api-contract-impact.yaml`. `gx-api-account` implements the contract-generated interface only and does not manually duplicate generated interfaces or DTO types.

The public response is fixed for the lifetime of the deployment and must not be sourced from a runtime database or update mechanism.

## Spring Cloud Gateway

- Route only the explicitly defined public dashboard operation from browser traffic to `gx-api-account`.
- Use the `gx-api-account` Compose service name as the upstream target.
- Define the public route with explicit method predicates.
- Gateway owns CORS and permits the approved frontend origin and public `GET` and `OPTIONS` methods.
- Do not expose the backend service port outside Compose networking.

## Authentication and Authorization

- The public operation requires no OIDC bearer token in all environments.
- Gateway and backend security must explicitly permit the public route.
- Future protected account operations use OIDC bearer validation with Keycloak `26.0.5`.
- Public route handling must set `user-id=anonymous` and must not require a subject claim.

## Database Ownership

- No dashboard message table or persistence mechanism is required.
- If `gx-api-account` has an independent database for unrelated account capabilities, the public message remains static and no database read or write is required.
- No cross-service database access is permitted.

## Cross-Service Communication

- Browser traffic uses `gx-bank-ui` → `gx-gateway` → `gx-api-account`.
- `gx-api-account` has no outbound application-service dependency for requirement-001.
- All HTTP traffic carries `X-Request-ID` and preserves the same request ID between browser, Gateway, and backend.

## Testing Strategy

- Contract library: validate OpenAPI syntax and Maven packaging.
- Backend: JUnit 5 unit tests, generated-contract compliance tests, Spring controller tests, and public route integration tests.
- Gateway: route tests for public access, method predicates, CORS, upstream availability, and 503 behavior.
- Compatibility: verify backend and frontend are generated from the same contract artifact version.
- Test exact response text and anonymous access across the local environment.

## Dependency Compatibility

- Spring Cloud Gateway is selected from the Spring Cloud `2025.0.1` train and must remain compatible with Spring Boot `3.5.7`.
- Java must use `17.0.17` Zulu or the exact approved equivalent catalog value; Maven must remain `3.8.8`.
- OpenAPI Generator Java must remain `7.16.0`.
- Contract Maven coordinates and semantic versions must remain exact and immutable after release.

## Risks

- Public security inheritance could block anonymous requests.
- Gateway CORS or upstream route changes could prevent browser delivery.
- Contract drift could cause generated backend/frontend types to differ.
- Introducing persistence for a static message would violate the approved scope.

## Open Questions

- None.
