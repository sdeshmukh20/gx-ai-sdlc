# Infrastructure Architecture

- Requirement ID: requirement-002
- Architecture Version: architecture-v1

## Scope

Provide Docker Compose topology for MySQL `8.0.44`, the custom Keycloak `26.0.5` image, the existing Gateway, backend, and frontend. Keycloak owns MySQL identity persistence only; the application backends do not access the identity database.

## Docker Compose Topology

- Compose project: `gx-app`.
- Services: `gx-identity-server`, `mysql-keycloak` or owner-approved exact service name, `gx-gateway`, `gx-api-account`, `gx-bank-ui`, and existing observability services only where approved by architecture/runtime scope.
- `gx-bank-ui` host port remains `5173`.
- `gx-gateway` host port remains `8081`; backend host port remains unpublished.
- `gx-api-account` remains on internal port `8080`.
- Publish Keycloak only as required for the browser OIDC flow; exact host port and issuer URL require Q-002-003 resolution.
- Publish MySQL only within the Compose application network; exact host exposure is not approved.

## Networks

- One dedicated application network, `gx-app-network`.
- Keycloak and MySQL communicate only on the Compose network using service names.
- Browser traffic reaches Keycloak and Gateway through explicitly approved host URLs.
- No backend container or host process accesses MySQL identity data directly.

## Volumes

- Named persistent volume for MySQL `8.0.44` identity data.
- No volume or bind mount may expose realm/private-key secrets.
- Controlled startup import assets are embedded in the custom image or copied from source-controlled build context.

## MySQL

- Exact approved database: MySQL `8.0.44`.
- Local credential pair for this requirement: `root/root`, kept outside source control and provided through approved local environment/secret handling.
- Keycloak is the only application component with database access.
- Schema initialization and evolution are owned by Keycloak.
- Health and restart behavior must preserve identity data through the named volume.
- Internal port and optional host publication are unresolved in Q-002-004; do not infer a host port.

## Keycloak

- Custom image base: `quay.io/keycloak/keycloak:26.0.5`.
- Repository owner: `gx-identity-server`.
- Build exact Tailwind `3.4.17` CSS for production; do not use CDN or runtime Tailwind generation.
- Import and reconcile source-controlled GX realm/client JSON during controlled startup.
- Realm name, public browser client ID, redirect URIs, logout URIs, and post-registration continuation URI require explicit values from Q-002-001, Q-002-002, and Q-002-005.
- Registration fields: username, email, password, password confirmation.
- Duplicate email rejection must return a clear sanitized conflict result.
- Registration theme and login theme share duplicated design tokens with `gx-bank-ui`.
- Realm JSON must contain no real passwords or private keys.

## Observability

- Preserve OpenTelemetry, Micrometer, and Grafana where these capabilities are enabled by the approved runtime scope.
- Correlation fields at infrastructure boundaries: `request-id`, `trace-id`, `span-id`, Compose service and container identity.
- Never log tokens, passwords, authorization headers, or MySQL credentials.

## Health and Startup

- Define stable health checks for MySQL and Keycloak.
- Start MySQL before Keycloak and wait for a healthy database state.
- Start identity before browser activation and protected deployment where required.
- Gateway and backend startup must not bypass OIDC issuer configuration.
- Exact approved health endpoints and evidence remain subject to implementation verification and the requirement's exact-health acceptance condition.
- Docker context `colima`, Engine `27.4.0`, CLI `29.1.1`, and Compose `2.39.2` are mandatory.

## Configuration and Secrets

- Commit `.env.example` with property names and approved non-secret examples/placeholders only.
- Never commit `.env`, credentials, private keys, or secret values.
- `root/root` is approved only for the local environment and must not enter source-controlled Compose or realm JSON.

### Configuration Contract

| Property name                     | Consumer service                                             | Required | Classification | Approved source                   | Validation rule                                         | Activation boundary  |
| --------------------------------- | ------------------------------------------------------------ | -------- | -------------- | --------------------------------- | ------------------------------------------------------- | -------------------- |
| KEYCLOAK_HOST_URL                 | `gx-bank-ui`, `gx-gateway`, `gx-api-*`                       | yes      | non-secret     | architecture Q-002-003 resolution | HTTPS for non-local or exact approved local HTTP origin | deployed application |
| KEYCLOAK_REALM                    | `gx-bank-ui`, `gx-gateway`, `gx-api-*`, `gx-identity-server` | yes      | non-secret     | realm JSON resolved by Q-002-001  | exact realm name across all consumers                   | deployed application |
| KEYCLOAK_BROWSER_CLIENT_ID        | `gx-bank-ui`                                                 | yes      | non-secret     | realm JSON resolved by Q-002-002  | public client; no browser secret                        | deployed application |
| KEYCLOAK_REDIRECT_URI             | `gx-bank-ui`                                                 | yes      | non-secret     | architecture Q-002-002 resolution | exact approved frontend origin and route                | deployed application |
| KEYCLOAK_POST_LOGOUT_REDIRECT_URI | `gx-bank-ui`                                                 | yes      | non-secret     | architecture Q-002-002 resolution | exact approved frontend origin and route                | deployed application |
| KEYCLOAK_DB_USER                  | `gx-identity-server`                                         | yes      | secret         | approved local secret/environment | exact approved local secret source                      | binding-only         |
| KEYCLOAK_DB_PASSWORD              | `gx-identity-server`                                         | yes      | secret         | approved local secret/environment | exact approved local secret source                      | binding-only         |

## INFRA Deployment Boundary

- INFRA may bind and validate infrastructure properties.
- INFRA must not activate application behavior by starting/restarting application containers until the consumer implementation image exists.
- Frontend, Gateway, and backend deployments activate their resolved identity properties.

## Risks

- Missing exact realm/client/URI/port values makes the architecture draft non-deployable.
- MySQL credential handling must not conflict with source-control secrecy.
- Hostname, issuer, and redirect origin mismatch can invalidate PKCE or logout.

## Open Questions

- Q-002-001: exact realm name.
- Q-002-002: exact public browser client ID and redirect/logout URIs.
- Q-002-003: exact Keycloak host port and browser issuer URL.
- Q-002-004: exact MySQL host exposure/internal port policy.
- Q-002-005: exact post-registration continuation URI.
