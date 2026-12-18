# Infrastructure Architecture

- Requirement ID: requirement-002
- Architecture Version: architecture-v2

## Scope

Provide Docker Compose topology for MySQL `8.0.44`, the custom Keycloak `26.0.5` image, the existing Gateway, backend, and frontend. Keycloak owns MySQL identity persistence only; application backends do not access the identity database.

## Docker Compose Topology

- Compose project: `gx-app`.
- Services: `gx-identity-server`, `gx-mysql-keycloak`, `gx-gateway`, `gx-api-account`, `gx-bank-ui`, and existing observability services only where approved by architecture/runtime scope.
- `gx-bank-ui` host origin preference remains `http://localhost:5173`.
- `gx-gateway` host origin remains the existing requirement-001 topology unless an owner-approved environment change supersedes it.
- Backend host ports remain unpublished.
- Keycloak must be browser-reachable. Exact host publication is an approval item described below.
- MySQL must remain network-isolated by default.

## Networks

- One dedicated application network, `gx-app-network`.
- Keycloak and MySQL communicate only on the Compose network using service names.
- Browser traffic reaches Keycloak and Gateway through explicitly approved host URLs.
- No backend container or host process accesses MySQL identity data directly.

## Volumes

- Named persistent volume for MySQL `8.0.44` identity data.
- No volume or bind mount may expose realm/private-key secrets.
- Controlled startup import assets are embedded in the custom image or copied from a source-controlled build context.

## MySQL

- Exact approved database: MySQL `8.0.44`.
- Local credential pair for this requirement: `root/root`, kept outside source control and provided through approved local environment/secret handling.
- Keycloak is the only application component with database access.
- Schema initialization and evolution are owned by Keycloak.
- Health and restart behavior must preserve identity data through the named volume.
- Recommended internal port: MySQL `3306` on the Compose network. This is a protocol/service recommendation, not an owner-approved host publication decision.
- Recommended publication policy: do not publish MySQL to the host. Host publication requires exact approval and must use an approved property binding rather than an inferred default.

## Keycloak

- Custom image base: `quay.io/keycloak/keycloak:26.0.5`.
- Repository owner: `gx-identity-server`.
- Realm: `gxbank`.
- Public browser client: `gxweb`.
- Browser client: public, no browser secret, Authorization Code Flow with PKCE.
- Build exact Tailwind `3.4.17` CSS for production; do not use CDN or runtime Tailwind generation.
- Import and reconcile source-controlled `gxbank` realm/client JSON during controlled startup.
- Redirect and logout web origins must include `http://localhost:5173` if this Vite origin is approved for implementation activation.
- Post-registration continuation: redirect to the Keycloak login page. No automatic authenticated session is required from registration.
- Registration fields: username, email, password, password confirmation.
- Duplicate email rejection must return a clear sanitized conflict result.
- Registration and login themes share duplicated design tokens with `gx-bank-ui`.
- Realm JSON must contain no real passwords or private keys.

### Keycloak Host/Issuer Recommendation

- Recommendation: publish Keycloak host port `8180` and use browser-visible issuer `http://localhost:8180/realms/gxbank`.
- The exact host port and issuer remain owner approval items; they are not values from the constraint catalog.
- Container-to-container issuer/JWK discovery must use a resolvable Compose endpoint selected consistently with the browser issuer configuration and must not create issuer mismatch.

## Observability

- Preserve OpenTelemetry, Micrometer, and Grafana only where these capabilities are enabled by the approved runtime scope.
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

| Property name                     | Consumer service                                             | Required | Classification | Approved source                                    | Validation rule                                             | Activation boundary  |
| --------------------------------- | ------------------------------------------------------------ | -------- | -------------- | -------------------------------------------------- | ----------------------------------------------------------- | -------------------- |
| KEYCLOAK_HOST_URL                 | `gx-bank-ui`, `gx-gateway`, `gx-api-*`                       | yes      | non-secret     | owner approval of Q-002-003                        | exact approved browser issuer base URL                      | deployed application |
| KEYCLOAK_REALM                    | `gx-bank-ui`, `gx-gateway`, `gx-api-*`, `gx-identity-server` | yes      | non-secret     | resolved owner value `gxbank`                      | exact realm name across all consumers                       | deployed application |
| KEYCLOAK_BROWSER_CLIENT_ID        | `gx-bank-ui`                                                 | yes      | non-secret     | resolved owner value `gxweb`                       | public client; no browser secret                            | deployed application |
| KEYCLOAK_REDIRECT_URI             | `gx-bank-ui`                                                 | yes      | non-secret     | owner-prefixed Vite origin `http://localhost:5173` | exact approved frontend origin and route                    | deployed application |
| KEYCLOAK_POST_LOGOUT_REDIRECT_URI | `gx-bank-ui`                                                 | yes      | non-secret     | owner-prefixed Vite origin `http://localhost:5173` | exact approved frontend origin and route                    | deployed application |
| KEYCLOAK_DB_USER                  | `gx-identity-server`                                         | yes      | secret         | approved local secret/environment                  | exact approved local secret source                          | binding-only         |
| KEYCLOAK_DB_PASSWORD              | `gx-identity-server`                                         | yes      | secret         | approved local secret/environment                  | exact approved local secret source                          | binding-only         |
| MYSQL_HOST_PUBLISH_PORT           | `gx-infra`                                                   | no       | non-secret     | owner approval of Q-002-004                        | unset by default; explicit approved host binding if enabled | binding-only         |

## Service Port Table

| Service              | Container port | Host port | Exposure                 | Protocol | Approval/source status                                      |
| -------------------- | -------------- | --------- | ------------------------ | -------- | ----------------------------------------------------------- |
| `gx-api-account`     | `8080`         | None      | Compose network only     | HTTP     | Current approved local runtime profile                      |
| `gx-gateway`         | `8081`         | `8081`    | Host and Compose network | HTTP     | Current approved local runtime profile                      |
| `gx-bank-ui`         | `5173`         | `5173`    | Host and Compose network | HTTP     | Current approved local runtime profile                      |
| `gx-identity-server` | `8080`         | `8180`    | Host and Compose network | HTTP     | Architecture recommendation; awaiting architecture approval |
| `gx-mysql-keycloak`  | `3306`         | None      | Compose network only     | MySQL    | Architecture recommendation; awaiting architecture approval |

Rules:

- Backend containers do not publish host ports unless the architecture is explicitly reopened and approved for a debugging exception.
- MySQL never publishes a host port by default; Keycloak is its only database client.
- Keycloak publishes host port `8180` only after architecture approval. The browser issuer is then `http://localhost:8180/realms/gxbank`.
- The frontend and Gateway host ports remain `5173` and `8081` for the current approved local runtime profile.
- `.ai-sdlc/config/local-runtime.yaml` is the centralized runtime-profile and port-validation authority. Requirement-specific approved values are also documented in architecture `infra.md`. `constraints.yaml` remains reserved for exact runtime/framework/tool versions and fundamental technology constraints.

## INFRA Deployment Boundary

- INFRA may bind and validate infrastructure properties.
- INFRA must not activate application behavior by starting/restarting application containers until the consumer implementation image exists.
- Frontend, Gateway, and backend deployments activate their resolved identity properties.

## Risks

- If the recommended Keycloak host port or issuer is not approved, deployment must remain blocked until an exact approved value is supplied.
- MySQL credential handling must not conflict with source-control secrecy.
- Hostname, issuer, and redirect origin mismatch can invalidate PKCE or logout.

## Open Questions

- Q-002-003: exact Keycloak host port and browser issuer. Architecture recommendation: `8180` / `http://localhost:8180/realms/gxbank`.
- Q-002-004: exact MySQL host publication. Architecture recommendation: no host publication; internal Compose service port `3306`.
