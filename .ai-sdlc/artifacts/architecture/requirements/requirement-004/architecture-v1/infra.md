# Infrastructure Architecture

- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Status: approved
- Approved By: owner
- Approved At: "2026-12-20T09:13:42Z"

## Scope

Preserve the approved local Docker Compose topology and do not activate a new runtime profile or host publication for requirement-004. Banking account and beneficiary persistence is owned by `gx-api-account` and is isolated from Keycloak MySQL.

## Docker Compose Topology

- Compose project: `gx-app`.
- Existing services remain: `gx-bank-ui`, `gx-gateway`, `gx-api-account`, `gx-identity-server`, `gx-mysql-keycloak`, and approved observability services.
- A separate banking database service may be provisioned only as an implementation activation of the approved banking persistence boundary.
- Proposed implementation/detail service name: `gx-mysql-banking` (or `gx-banking-db`). The exact service name remains implementation detail.
- The banking database schema is exactly `gx_banking`.
- No host port is published for `gx-api-account` or the banking database.
- No ad-hoc container startup or ad-hoc application process is authorized by this architecture document.

## Networks and Persistence

- Dedicated application network: `gx-app-network`.
- `gx-api-account` may use only its own service-owned banking MySQL database.
- `gx-identity-server` and `gx-mysql-keycloak` remain identity-only and are not shared by banking business APIs.
- Banking and identity named volumes are independent.
- No service accesses another service's database.
- Database credentials and secret references remain separate between Keycloak and banking MySQL.

## Banking Database Startup

- Banking MySQL exact version: `8.0.44`.
- Container port is MySQL `3306`; host port is null and no host exposure is approved.
- The banking database must be healthy before `gx-api-account` is considered ready.
- Liquibase changelogs execute on `gx-api-account` startup for accounts, beneficiaries, audit, and bootstrap seed data.
- Hibernate `ddl-auto=validate` must remain enabled.
- A Liquibase migration failure blocks `gx-api-account` startup; Compose health must not report the application ready in that state.
- The startup bootstrap YAML is create-if-absent and activated only by the approved demo/local profile.
- Seed reconciliation identifies customers by stable Keycloak subject ID or stable reconciled customer key, never mutable username or display name.

## Keycloak and Identity

- Keycloak exact version: `26.0.5`.
- Realm: `gxbank`.
- Browser public client: `gxweb`.
- Browser flow: Authorization Code Flow with PKCE.
- Role representation must distinguish exactly one `ADMIN` or `CUSTOMER` role; backend authorization must not accept simultaneous conflicting roles.
- Existing host port `8180` and browser issuer remain from the approved requirement-002 runtime profile.

## Observability and Correlation

- Preserve OpenTelemetry, Micrometer, and Grafana scope only as approved by runtime configuration.
- Infrastructure and application boundaries preserve `request-id`, `trace-id`, `span-id`, service, method, path, status, and duration where available.
- `X-Request-ID` is returned on every application response and is not consumed as a secret or personal identifier.
- Never log bearer tokens, passwords, secrets, full bodies, or personal beneficiary/account data.

## Health and Startup

- Banking database must be healthy before `gx-api-account` is considered ready.
- Liquibase migration completion is a startup gate for `gx-api-account`.
- A migration or bootstrap reconciliation failure blocks readiness and must not silently start with incomplete schema or seed state.
- Keycloak/MySQL startup and identity issuer configuration remain from requirement-002.
- Gateway and `gx-api-account` must not start in a state that skips bearer validation or issuer configuration.
- Existing frontend and Gateway health behavior remains unchanged by this draft.

## Configuration and Secrets

- Commit `.env.example` only with property names and non-secret placeholders.
- Never commit `.env`, database credentials, private keys, or tokens.
- Banking and identity databases use separate credentials and secret references.
- Add only properties explicitly required by approved implementation scope.
- Bootstrap seed values and stable customer reconciliation keys may be source-controlled only when no credential or secret is included.

## Service Port Table

| Service                                    | Container port | Host port | Exposure                 | Protocol | Approval/source status                                                      |
| ------------------------------------------ | -------------: | --------: | ------------------------ | -------- | --------------------------------------------------------------------------- |
| `gx-api-account`                           |         `8080` |      null | Compose network only     | HTTP     | Current approved local runtime profile; requirement-004 adds no host change |
| `gx-gateway`                               |         `8081` |    `8081` | Host and Compose network | HTTP     | Current approved local runtime profile                                      |
| `gx-bank-ui`                               |         `5173` |    `5173` | Host and Compose network | HTTP     | Current approved local runtime profile                                      |
| `gx-identity-server`                       |         `8080` |    `8180` | Host and Compose network | HTTP     | Requirement-002 architecture-v3 approved and runtime profile TICKET-010     |
| `gx-mysql-keycloak`                        |         `3306` |    `3307` | Host and Compose network | MySQL    | Requirement-002 architecture-v3 approved and runtime profile TICKET-010     |
| `gx-mysql-banking` (implementation detail) |         `3306` |      null | Compose network only     | MySQL    | Requirement-004 draft; no host publication; not active                      |

No port outside this table may be invented or activated during architecture-v1.

## Docker Constraints

- Docker context `colima`.
- Docker Engine `27.4.0`.
- Docker CLI `29.1.1`.
- Docker Compose `2.39.2`.
- Java service images use only the approved Java base image constraint.
- MySQL exact version is `8.0.44`.

## Deployment Boundary

- INFRA may bind and validate architecture-approved topology and properties.
- INFRA must not start or activate a new under-development banking image outside the approved Development/Local Docker lifecycle.
- Requirement-004 architecture approval alone does not activate banking runtime deployment or a banking database profile.
- Official Docker integration remains subject to a separate runtime-profile activation and merge lifecycle.

## Risks

- Sharing a banking database with identity or another service would violate service ownership and cross-service database constraints.
- A new host port or new database exposure would be inconsistent with requirement-004's ownership boundaries unless explicitly reopened and approved.
- Role claim or realm configuration drift can invalidate backend authorization despite a healthy topology.
- Liquibase migration failure or unchecked bootstrap behavior can leave incomplete readiness and must be treated as a startup block.
