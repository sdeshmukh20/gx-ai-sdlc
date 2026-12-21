# Infrastructure Architecture

- Requirement ID: requirement-005
- Architecture Version: architecture-v1
- Status: draft

## Topology and Ownership

Reuse the existing local Compose deployment: frontend, Gateway, account service, banking database, identity service and identity database. The banking database remains owned by the account service; identity persistence is separate. No new infrastructure service is proposed. The account-service migration owns the city-code seed, existing-account mapping and beneficiary constraints; infrastructure supplies approved bindings and does not independently restart consumers to activate them.

## Local Service Ports

| Service            | Container port | Host port | Exposure                     | Protocol  | Authority/status                                                                        |
| ------------------ | -------------- | --------- | ---------------------------- | --------- | --------------------------------------------------------------------------------------- |
| gx-bank-ui         | 5173           | 5173      | Browser/host                 | HTTP      | Host port: approved local runtime profile; container port: existing Compose baseline    |
| gx-gateway         | 8081           | 8081      | Browser/host                 | HTTP      | Host port: approved local runtime profile; container port: existing Compose baseline    |
| gx-api-account     | 8080           | null      | Internal application network | HTTP      | Host absence: approved local runtime profile; container port: existing Compose baseline |
| gx-identity-server | 8080           | 8180      | Browser/host                 | HTTP      | Existing Compose baseline; host mapping requires confirmation against runtime authority |
| gx-mysql-keycloak  | 3306           | 3307      | Host and internal network    | MySQL/TCP | Existing Compose baseline; host mapping requires confirmation against runtime authority |
| gx-mysql-banking   | 3306           | 3308      | Host and internal network    | MySQL/TCP | Existing Compose baseline; host mapping requires confirmation against runtime authority |

The active local-runtime profile explicitly lists frontend and Gateway host ports and no backend host port; identity and database host mappings are not listed there and are recorded as baseline values pending owner/runtime-authority confirmation, not new approved ports. Do not copy runtime/image versions here: consult the constraints catalog for exact approved values.

## Deployment and Observability

Use the centralized Local Docker lifecycle with service-scoped deployment and approved manifest/secret references; never embed real credentials in artifacts. Keep Keycloak realm persistence and existing identity configuration; no realm change is assumed. Verify banking and identity health, migrations and rollback/restore evidence before component activation. OpenTelemetry, Micrometer and Grafana remain subject to approved scope; no new observability component is introduced.

## Validation

Validate rendered configuration without exposing secrets, network isolation, service health, startup order, backup and restoration, and that pre-existing data survives the account/beneficiary migration. Check the service-owned database and per-service configuration independently. Preserve containers and images per runtime retention policy.
