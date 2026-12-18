# Infrastructure Architecture

- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Reopened from: architecture-v2
- Reopening change: allow direct host access to MySQL

## Scope

Provide Docker Compose topology for MySQL `8.0.44`, the custom Keycloak `26.0.5` image, the existing Gateway, backend, and frontend. Keycloak owns MySQL identity persistence only; application backends do not access the identity database.

## Docker Compose Topology

- Compose project: `gx-app`.
- Services: `gx-identity-server`, `gx-mysql-keycloak`, `gx-gateway`, `gx-api-account`, `gx-bank-ui`, and existing observability services only where approved by architecture/runtime scope.
- `gx-bank-ui` host origin preference remains `http://localhost:5173`.
- `gx-gateway` host origin remains the existing requirement-001 topology unless an owner-approved environment change supersedes it.
- Backend host ports remain unpublished.
- Keycloak must be browser-reachable. Exact host publication is an approval item described below.
- MySQL is network-isolated by default while architecture-v3 explicitly allows a host-side database connection through the recommended `3307:3306` binding.

## Networks

- One dedicated application network, `gx-app-network`.
- Keycloak and MySQL communicate only on the Compose network using service name `gx-mysql-keycloak` and container port `3306`.
- Browser traffic reaches Keycloak and Gateway through explicitly approved host URLs.
- No backend container or host process accesses MySQL identity data except approved host database/debug tooling; application business services must not access the identity database.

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
- Container port: `3306` on the Compose network.
- Recommended host publication: `3307:3306`, exposed on the host and available on `gx-app-network`.
- Host endpoint after activation: `localhost:3307`.
- Compose endpoint after activation: `gx-mysql-keycloak:3306`.
- Do not publish host port `3306`; `3307` avoids a common macOS host conflict while preserving the MySQL container port `3306`.
- Host publication is a deliberate architecture recommendation awaiting architecture-v3 approval and subsequent runtime-profile activation. It must not be inferred as active merely by this draft.
- The host binding must remain constrained to the local environment and must not imply production exposure.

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
- Verify host-side MySQL reachability on `localhost:3307` and Compose-side reachability on `gx-mysql-keycloak:3306` after activation.
- Exact approved health endpoints and evidence remain subject to implementation verification and the requirement's exact-health acceptance condition.
- Docker context `colima`, Engine `27.4.0`, CLI `29.1.1`, and Compose `2.39.2` are mandatory.

## Configuration and Secrets

- Commit `.env.example` with property names and approved non-secret examples/placeholders only.
- Never commit `.env`, credentials, private keys, or secret values.
- `root/root` is approved only for the local environment and must not enter source-controlled Compose or realm JSON.

### Configuration Contract

| Property name                     | Consumer service                                             | Required | Classification | Approved source                                            | Validation rule                                                                | Activation boundary  |
| --------------------------------- | ------------------------------------------------------------ | -------- | -------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------- |
| KEYCLOAK_HOST_URL                 | `gx-bank-ui`, `gx-gateway`, `gx-api-*`                       | yes      | non-secret     | owner approval of Q-002-003                                | exact approved browser issuer base URL                                         | deployed application |
| KEYCLOAK_REALM                    | `gx-bank-ui`, `gx-gateway`, `gx-api-*`, `gx-identity-server` | yes      | non-secret     | resolved owner value `gxbank`                              | exact realm name across all consumers                                          | deployed application |
| KEYCLOAK_BROWSER_CLIENT_ID        | `gx-bank-ui`                                                 | yes      | non-secret     | resolved owner value `gxweb`                               | public client; no browser secret                                               | deployed application |
| KEYCLOAK_REDIRECT_URI             | `gx-bank-ui`                                                 | yes      | non-secret     | owner-prefixed Vite origin `http://localhost:5173`         | exact approved frontend origin and route                                       | deployed application |
| KEYCLOAK_POST_LOGOUT_REDIRECT_URI | `gx-bank-ui`                                                 | yes      | non-secret     | owner-prefixed Vite origin `http://localhost:5173`         | exact approved frontend origin and route                                       | deployed application |
| KEYCLOAK_DB_USER                  | `gx-identity-server`                                         | yes      | secret         | approved local secret/environment                          | exact approved local secret source                                             | binding-only         |
| KEYCLOAK_DB_PASSWORD              | `gx-identity-server`                                         | yes      | secret         | approved local secret/environment                          | exact approved local secret source                                             | binding-only         |
| MYSQL_HOST_PUBLISH_PORT           | `gx-infra`                                                   | no       | non-secret     | owner request plus architecture-v3 approval of `3307:3306` | exactly `3307:3306`; host endpoint `localhost:3307`, container endpoint `3306` | binding-only         |

## Service Port Table

| Service              | Container port | Host port | Exposure                 | Protocol | Approval/source status                                                                                                      |
| -------------------- | -------------- | --------- | ------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------- |
| `gx-api-account`     | `8080`         | null      | Compose network only     | HTTP     | Current approved local runtime profile                                                                                      |
| `gx-gateway`         | `8081`         | `8081`    | Host and Compose network | HTTP     | Current approved local runtime profile                                                                                      |
| `gx-bank-ui`         | `5173`         | `5173`    | Host and Compose network | HTTP     | Current approved local runtime profile                                                                                      |
| `gx-identity-server` | `8080`         | `8180`    | Host and Compose network | HTTP     | Architecture recommendation; awaiting architecture-v3 approval                                                              |
| `gx-mysql-keycloak`  | `3306`         | `3307`    | Host and Compose network | MySQL    | Owner-requested explicit architecture recommendation: `3307:3306`; awaiting architecture-v3 approval and runtime activation |

Rules:

- Backend containers do not publish host ports unless the architecture is explicitly reopened and approved for a debugging exception.
- MySQL exposes host port `3307` mapped to container port `3306` only after architecture-v3 approval and runtime-profile activation.
- MySQL remains reachable internally at `gx-mysql-keycloak:3306` for Keycloak on `gx-app-network`.
- Keycloak publishes host port `8180` only after architecture approval. The browser issuer is then `http://localhost:8180/realms/gxbank`.
- The frontend and Gateway host ports remain `5173` and `8081` for the current approved local runtime profile.
- Host port `3306` remains unpublished so macOS-local MySQL services are not conflicted.
- `.ai-sdlc/config/local-runtime.yaml` is the centralized runtime-profile and port-validation authority. Its existing MySQL entry remains unchanged in this architecture phase unless a later explicit runtime activation scope authorizes it.
- `constraints.yaml` remains reserved for exact runtime/framework/tool versions and fundamental technology constraints.

## INFRA Deployment Boundary

- INFRA may bind and validate infrastructure properties.
- INFRA must not activate application behavior by starting/restarting application containers until the consumer implementation image exists.
- Frontend, Gateway, and backend deployments activate their resolved identity properties.
- Architecture-v3 approval and runtime-profile activation are required before host port `3307` becomes active.

## Risks

- If architecture-v3 is not approved, MySQL host publication must remain inactive and Keycloak deployment must continue without a host binding.
- Host port `3307` or host database credentials may conflict with local tooling or expose the identity database beyond the intended local boundary.
- MySQL credential handling must not conflict with source-control secrecy.
- Hostname, issuer, and redirect origin mismatch can invalidate PKCE or logout.

## Open Questions

- Q-002-003: exact Keycloak host port and browser issuer. Architecture recommendation: `8180` / `http://localhost:8180/realms/gxbank`.
- Q-002-004: resolved for architecture-v3: direct MySQL host access is allowed. Publish host `3307` to container `3306` (`3307:3306`) while retaining Compose-network access; architecture approval and runtime activation remain required.
