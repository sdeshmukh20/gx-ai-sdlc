# Ticket Plan — requirement-001

- Status: awaiting_approval
- Architecture: architecture-v2
- Requirement: requirement-001
- Contract: `com.gx:gx-lib-api-account:1.0.0`

## Scope

Create implementation, configuration, validation, and test setup tickets for the GX Bank public dashboard.

## Hierarchy

```text
TICKET-001 EPIC — GX Bank public dashboard
├── TICKET-002 STORY [CONTRACT] — Contract baseline
│   └── TICKET-003 SUBTASK [CONTRACT] — Verify contract artifact and generation
├── TICKET-004 STORY [BE] — Backend public dashboard API
│   ├── TICKET-005 SUBTASK [BE, CONTRACT] — Integrate contract artifact
│   ├── TICKET-006 SUBTASK [BE] — Implement dashboard API
│   └── TICKET-007 SUBTASK [BE, VALIDATION] — Add backend tests
├── TICKET-008 STORY [GATEWAY] — Gateway public dashboard route
│   ├── TICKET-009 SUBTASK [GATEWAY] — Add public route
│   ├── TICKET-010 SUBTASK [GATEWAY, CONFIG] — Configure Gateway CORS
│   └── TICKET-011 SUBTASK [GATEWAY, VALIDATION] — Add Gateway health verification
├── TICKET-012 STORY [FE] — Dashboard frontend
│   ├── TICKET-013 SUBTASK [FE, CONTRACT] — Generate frontend SDK
│   ├── TICKET-014 SUBTASK [FE] — Implement dashboard page
│   └── TICKET-015 SUBTASK [FE, VALIDATION] — Add frontend component and browser tests
├── TICKET-016 STORY [INFRA] — Local Docker Compose deployment
│   ├── TICKET-017 SUBTASK [INFRA, CONFIG] — Configure application containers
│   └── TICKET-018 SUBTASK [INFRA, VALIDATION] — Configure startup and health checks
└── TICKET-019 STORY [VALIDATION] — End-to-end dashboard validation
    ├── TICKET-020 SUBTASK [INFRA, VALIDATION] — Deploy local stack
    └── TICKET-021 SUBTASK [VALIDATION, TEST-DATA] — Verify anonymous dashboard flow
```

## TDD Mapping

- TDD-001 Contract baseline — TICKET-002, TICKET-003
- TDD-002 Backend API — TICKET-004 through TICKET-007
- TDD-003 Gateway routing — TICKET-008 through TICKET-011
- TDD-004 Frontend dashboard — TICKET-012 through TICKET-015
- TDD-005 Docker Compose infrastructure — TICKET-016 through TICKET-018
- TDD-006 End-to-end validation — TICKET-019 through TICKET-021

## Dependency Sequence

1. TICKET-003 enables contract integration.
2. TICKET-005 and TICKET-009 proceed after TICKET-003.
3. TICKET-006 proceeds after TICKET-005.
4. TICKET-009 and TICKET-010 proceed after backend implementation is available.
5. TICKET-013 proceeds after TICKET-003.
6. TICKET-014 proceeds after TICKET-013.
7. TICKET-017 proceeds after backend, Gateway, and frontend implementation artifacts are available.
8. TICKET-020 proceeds after TICKET-017 and TICKET-018.
9. TICKET-021 proceeds after TICKET-020 and component tests are complete.

## Exclusions

- No contract change or shared-component change.
- No MySQL or Keycloak implementation.
- No Prometheus, Grafana, Tempo, OTLP, or Micrometer implementation.
- No runtime message update mechanism.
