# TICKET-009: Configure Local Identity Infrastructure Prerequisites

- Ticket ID: TICKET-009
- Title: Configure Local Identity Infrastructure Prerequisites
- Requirement ID: requirement-002
- Architecture Version: architecture-v3
- Hierarchy Level: STORY
- Labels: INFRA, CONFIG, VALIDATION
- Primary Label: INFRA
- Parent Ticket: TICKET-008
- Epic: TICKET-008
- Repository/Target: gx-infra
- Status: DEPLOYED
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-19T00:00:00Z
  - Not a Label: true

## Requirement Traceability

- Requirement IDs: requirement-002
- Architecture decisions: architecture-v3 overview and infra sections
- Contract impact artifact: architecture-v3/api-contract-impact.yaml
- Contract artifact and version: none; no OpenAPI operation or shared component is changed

## Description

Create the local infrastructure prerequisite for the approved GX identity boundary: MySQL `8.0.44` identity persistence, custom Keycloak `26.0.5` topology, dedicated network and volume, health/startup ordering, and architecture-v3 configuration bindings in `gx-infra`.

## Scope

### In Scope

- Docker Compose service and network topology for `gx-mysql-keycloak` and `gx-identity-server`.
- Named persistent MySQL volume and MySQL-before-Keycloak startup/health behavior.
- Binding-only host configuration for MySQL `3307:3306` and Keycloak `8180:8080`.
- `.env.example` entries and external secret references for database credentials.
- Compose configuration validation and redacted/effective configuration evidence.
- Explicitly document no application-image build or runtime activation in this Story.

### Out of Scope

- Docker runtime activation or container startup/restart.
- Building or activating identity, frontend, Gateway, backend, or API application images.
- Keycloak realm/client/theme implementation, browser PKCE, or bearer-token validation implementation.
- New or changed GX OpenAPI operations or shared components.
- Production secrets, domains, certificates, or deployment.

## API and Contract Details

- Operation ID: not-applicable
- Method: not-applicable
- Path: not-applicable
- Shared component impact: none
- Request/response summary: no GX REST contract changes
- Contract authority: architecture-v3/api-contract-impact.yaml and existing unchanged gx-lib-api-account contract

## Implementation Tasks

- [ ] Add `gx-mysql-keycloak` as MySQL `8.0.44` on `gx-app-network`, container port `3306`, and named persistent volume.
- [ ] Add the architecture-v3 host binding `3307:3306` without publishing host port `3306`.
- [ ] Add `gx-identity-server` topology for custom Keycloak `26.0.5` and host binding `8180:8080` as binding-only scope.
- [ ] Add stable health checks and startup ordering from MySQL before Keycloak.
- [ ] Add `.env.example` placeholders for realm, browser client, issuer/host, and external database secret references.
- [ ] Keep `root/root` and all credentials outside Git; never log or commit effective secret values.
- [ ] Validate Compose configuration and evidence without starting or restarting application containers.

## Prerequisites

- TICKET-008 approved at Epic level.
- Requirement-002 and architecture-v3 approved and active.
- Exact Docker constraints: Colima, Docker Engine `27.4.0`, Docker CLI `29.1.1`, Docker Compose `2.39.2`.
- `gx-infra` repository is resolved as an application repository and source/working-tree state is valid before development.
- Runtime activation, container startup, and application deployment remain separate owner-approved actions.

## Configuration or Test Data

- Target file/service: `gx-infra/docker-compose.yml`, optional override, `.env.example`, `gx-mysql-keycloak`, `gx-identity-server`
- Environment variables:
  - KEYCLOAK_HOST_URL
  - KEYCLOAK_REALM=gxbank
  - KEYCLOAK_BROWSER_CLIENT_ID=gxweb
  - KEYCLOAK_DB_USER
  - KEYCLOAK_DB_PASSWORD
  - MYSQL_HOST_PUBLISH_PORT=3307:3306
- Authentication/context setup: realm `gxbank`, public client `gxweb`, no browser secret
- Seed data: none; no real identity or personal data
- Cleanup/reset procedure: no destructive volume reset in this Story; later activation/deployment owns explicit reset approval
- Secret and personal-data rules: credentials and private values remain outside Git; placeholders and external secret references only

### Configuration Contract

- Consumer service: gx-infra and later gx-identity-server
- Property name: KEYCLOAK_HOST_URL, KEYCLOAK_REALM, KEYCLOAK_BROWSER_CLIENT_ID, KEYCLOAK_DB_USER, KEYCLOAK_DB_PASSWORD, MYSQL_HOST_PUBLISH_PORT
- Required: yes for infrastructure identity bindings
- Type: string or host/container port binding
- Classification: secret for KEYCLOAK_DB_USER and KEYCLOAK_DB_PASSWORD; non-secret otherwise
- Approved source: architecture-v3 and owner-approved external local secret/environment
- Secret reference: required for database credentials
- Validation rule: exact realm `gxbank`, client `gxweb`, issuer `http://localhost:8180/realms/gxbank`, MySQL `3307:3306`, and no secret values in Git
- Default: approved only where architecture-v3 states it; otherwise none
- Application activation ticket: later explicit identity/application deployment

### Infrastructure Prerequisite Scope

- INFRA Ticket ID: TICKET-009
- Required INFRA lifecycle state: DEPLOYED for activation, not automatically changed by ticket creation
- Compose/service/network/volume/health change: yes
- INFRA may deploy property binding: yes, binding only
- INFRA must not start or restart application containers: yes

## Dependencies

- Blocking ticket IDs:
  - none. TICKET-008 is the hierarchy parent and Epic, not a blocking implementation dependency.
- Dependent ticket IDs:
  - Ticket ID: TICKET-010
  - Relationship: ENABLES
  - Required lifecycle state of TICKET-009: DEPLOYED
  - TICKET-010 cannot enter IN_PROGRESS until TICKET-009 is DEPLOYED
- Repository dependency cycle check: acyclic

## Acceptance Criteria

- [ ] TICKET-009 is under parent Epic TICKET-008 and repository `gx-infra` only.
- [ ] Compose binds MySQL `3307:3306`, container `3306`, and Keycloak host/issuer configuration exactly as architecture-v3.
- [ ] Keycloak/MySQL startup and health topology preserve the MySQL named volume and isolate it from application databases.
- [ ] `.env.example` contains approved property names/placeholders only and no real credentials or private keys.
- [ ] Compose validation and evidence do not start, restart, or activate application containers or images.
- [ ] No GX REST endpoint, shared component, realm implementation, theme, PKCE, or bearer policy is introduced in this Ticket.
- [ ] TDD-002 maps exactly to TICKET-009.

## Verification

- Build command: infrastructure static validation only; no application image build is permitted in this Ticket.
- Test command: centralized Compose configuration/hash validation where available; no ad-hoc Docker startup.
- Deployment/health command: not applicable until a separate explicit deployment action activates runtime.
- TDD Endpoint Curl Verification: not applicable
- Evidence location: `.ai-sdlc/artifacts/development/requirement-002/TICKET-009-evidence.md` after development begins
- Negative and rollback cases: missing secret reference, occupied host ports, issuer mismatch, secret leakage, startup-order failure, and persistence/volume rollback

## Definition of Done

- [ ] Implementation scope complete for infrastructure-only topology and bindings
- [ ] Contract or configuration rules satisfied
- [ ] Unit tests added or not applicable
- [ ] Integration tests added or not applicable
- [ ] Evidence recorded
- [ ] Traceability complete
- [ ] Documentation updated or not applicable
- [ ] No runtime/container activation performed

## TDD Mapping

- TDD ID: TDD-002
- TDD artifact: .ai-sdlc/artifacts/tickets/requirement-002/tdds/TDD-002.md

## Owner Deployment Confirmation

- Status: DEPLOYED
- Approved By: owner
- Approved At: 2026-12-18T20:47:02Z
- Confirmation: Binding-only infrastructure deployment evidence is owner-confirmed as artifact availability; no runtime activation occurred.
- Scope Distinction: Compose/host-binding artifact availability is deployed; application containers and identity runtime were not started or activated.
- Redacted Configuration Hash: 99c9222e27c4ba52dd04077c3ce0c8d4333dceab2596e1ef9f8d0ff06f664cdc
- Evidence: .ai-sdlc/artifacts/development/requirement-002/TICKET-009-evidence.md

- PR Merge Record:
  - PR: https://github.com/sdeshmukh20/gx-infra/pull/2
  - PR Number: 2
  - Merge Commit: 7fcd86fe3ac47ccd8ad423c06ad41b9128127ab6
  - Source Branch: story/TICKET-009-local-infra
  - Target Epic Branch: feature/TICKET-008-identity
  - Merge Timestamp: 2026-12-18T20:37:28Z
