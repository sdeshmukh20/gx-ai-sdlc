# TICKET-016: Provision Banking Database Infrastructure

- Ticket ID: TICKET-016
- Title: Provision Banking Database Infrastructure
- Requirement ID: requirement-004
- Architecture Version: architecture-v1
- Hierarchy Level: STORY
- Labels: INFRA, CONFIG, VALIDATION
- Primary Label: INFRA
- Parent Ticket: TICKET-014
- Epic: TICKET-014
- Repository/Target: gx-infra
- Status: DEPLOYED
- Owner Approval:
  - Status: approved
  - Approved By: owner
  - Approved At: 2026-12-20T09:25:01Z
  - Is Label: false
- Owner Deployment Confirmation:
  - Status: approved
  - Approved By: owner
  - Confirmed At: 2026-12-20T12:18:13Z
  - Scope: gx-mysql-banking MySQL 8.0.44 running and healthy; gx_banking schema exists; no host port publication
- Evidence: `.ai-sdlc/artifacts/development/requirement-004/TICKET-016-evidence.md`
- PR: https://github.com/sdeshmukh20/gx-infra/pull/5
- PR state: MERGED
- Merge commit: a98cab7c0fed274f387d1b6721c2ebb535fa198d
- Merge timestamp: 2026-12-20T11:28:14Z

## Requirement Traceability

- Requirement IDs: requirement-004
- Architecture decisions: architecture-v1 overview and infra sections
- Contract impact artifact: `.ai-sdlc/artifacts/architecture/requirements/requirement-004/architecture-v1/api-contract-impact.yaml`
- Contract artifact and version: none for infrastructure topology

## Description

Provision the separate `gx-mysql-banking`/`gx-banking-db` MySQL `8.0.44` banking database topology for schema `gx_banking`, without host publication or application-container activation.

## Scope

### In Scope

- Add the separate banking database Compose service on `gx-app-network` with MySQL `8.0.44`.
- Container port `3306`, no host port, independent named volume, dedicated credentials, and health check.
- `.env.example` names/placeholders for banking database connection properties and external secret references only.
- Schema name `gx_banking`, startup ordering/health contract, and Compose configuration validation.
- Preserve identity MySQL and Keycloak isolation and all existing approved topology.

### Out of Scope

- `gx-api-account` JPA/Liquibase/seed implementation.
- Identity realm role implementation.
- Gateway, frontend, account or beneficiary API behavior.
- Starting or activating application containers or application images.
- Host publication of banking database or backend ports.

## API and Contract Details

- Operation ID: not-applicable
- Method: not-applicable
- Path: not-applicable
- Shared component impact: none

## Implementation Tasks

- [ ] Add the banking MySQL Compose service and independent volume/network binding.
- [ ] Configure MySQL `8.0.44`, container port `3306`, no host port, health check, and `gx_banking` database initialization.
- [ ] Add non-secret placeholders and external secret references in `.env.example` only.
- [ ] Ensure no banking or identity database credentials or effective secrets are committed.
- [ ] Validate Compose configuration and redacted effective configuration without starting application containers.

## Prerequisites

- TICKET-014 and TDD-001 approved.
- Architecture-v1 active and constraints catalog exact.
- `gx-infra` on `main` and clean before development.
- Docker context/engine/CLI/Compose exact constraints from `.ai-sdlc/config/constraints.yaml`.

## Configuration or Test Data

- Target: `gx-infra/docker-compose.yml`, optional override, `.env.example`, and banking MySQL service.
- Consumer service: `gx-api-account`.
- Property names: banking database URL, database name `gx_banking`, JDBC username secret reference, JDBC password secret reference.
- Type: URL/string/secret references.
- Classification: database credentials are secret; topology property values are non-secret.
- Secret source: owner-approved local `.env` or external secret provider; never Git.
- Synthetic test data: none; no real personal or credential values.
- Cleanup: no destructive volume reset without later explicit approval.

## Dependencies

- Blocking ticket IDs: none. TICKET-014 is hierarchy-only and not a runtime implementation dependency.
- Enables:
  - Ticket ID: TICKET-018
  - Relationship: ENABLES
  - Required lifecycle state: DEPLOYED
- Repository dependency cycle: acyclic.

## Acceptance Criteria

- [ ] TICKET-016 is a direct Story child of TICKET-014 and targets only `gx-infra`.
- [ ] Separate banking MySQL `8.0.44` service uses `gx_banking`, container port `3306`, no host port, and an independent volume/network.
- [ ] Identity MySQL and banking MySQL remain isolated; no cross-service database access is configured.
- [ ] `.env.example` contains property names/placeholders and external secret references only.
- [ ] Compose configuration validation passes and no application container/image is started or activated.
- [ ] TDD-003 maps exactly to TICKET-016.

## Verification

- Build command: infrastructure static/Compose validation only; no application image build.
- Test command: centralized Compose configuration validation and redacted configuration hash validation.
- Deployment/health command: topology artifact availability is separate from application runtime activation.
- TDD Endpoint Curl Verification: not applicable.
- Evidence location: `.ai-sdlc/artifacts/development/requirement-004/TICKET-016-evidence.md`
- Negative and rollback: host publication, shared identity/banking volume, missing secret reference, health/startup mismatch, credential leakage, and topology rollback.

## Definition of Done

- [ ] Banking database topology and isolation are complete.
- [ ] Secret and property contracts are complete.
- [ ] Compose validation passes or is documented as blocked.
- [ ] No application image/container is activated.
- [ ] Traceability and TDD mapping are complete.

## TDD Mapping

- TDD ID: TDD-003
- TDD artifact: `.ai-sdlc/artifacts/tickets/requirement-004/tdds/TDD-003.md`
