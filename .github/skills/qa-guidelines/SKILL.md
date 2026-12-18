---
name: qa-guidelines
description: "Apply GX QA rules for deployed Story verification, Ticket-specific acceptance criteria, TDD execution, evidence, defects, and QA lifecycle transitions."
user-invocable: false
disable-model-invocation: false
---

# GX QA Guidelines

## Authority

QA execution is governed by:

- `.ai-sdlc/config/ticket-lifecycle.yaml`
- `.ai-sdlc/config/development.yaml`
- `.ai-sdlc/config/constraints.yaml`
- `.ai-sdlc/config/guideline-registry.yaml`
- The selected Ticket, TDD, architecture, and deployment evidence

Do not invent acceptance criteria or substitute versions/platforms.

## Lifecycle

1. QA begins only for a `DEPLOYED` Story after owner approval.
2. Move `DEPLOYED → QA` when the selected QA specialist starts verification.
3. Record QA evidence before moving `QA → QA_DONE`.
4. On failure, keep `QA` or move `QA → DEPLOYED` with defect evidence.
5. Reopen development only through owner-approved lifecycle/action; QA agents do not implement fixes.

## QA Evidence

Use `.ai-sdlc/templates/qa-report.md` and write it to `.ai-sdlc/artifacts/qa/requirement-NNN/TICKET-NNN-qa-report.md`.

Every report must include:

- Selected Ticket and TDD
- Acceptance criteria and command/test mapping
- Environment and constraints
- Executed, passed, failed, and blocked suites
- Real output or evidence references
- Defect IDs and severity
- Final result
- Timestamp and approver

## Component QA

### BE API Spec

- Maven coordinate and artifact availability
- OpenAPI syntax/reference validation
- Java/TypeScript generation
- Immutable version and compatibility

### BE

- Unit/integration tests
- Endpoint status/payload/security/correlation
- Docker health and container behavior
- Upstream/failure behavior where applicable
- Docker Compose environment values and required application properties are effective in the running application.
- Secret references resolve without recording actual secret values.
- Invalid or missing required configuration fails safely.
- Required downstream credentials and connectivity are verified when a Ticket changes service use.

### FE

- Build and component tests
- Playwright browser verification
- Loading/success/unavailable states
- Gateway-only requests and exact text

### INFRA

- Docker context/Engine/CLI/Compose versions
- Network and Compose topology
- Health/startup/port isolation
- Public dashboard flow
- Cleanup without deleting approved images
- Compose property bindings render successfully.
- INFRA property activation is binding-only; it does not start or restart consumer application containers.
- INFRA QA verifies infrastructure scope only; application consumption belongs to the owning BE/FE/Gateway QA specialist.
- Infrastructure service health is verified separately from component connectivity and datasource behavior.

### IDENTITY

- Keycloak exact base image and custom image build
- Realm JSON syntax/import/reconciliation
- Tailwind compiled theme assets
- Registration, duplicate-email rejection, login/logout
- PKCE authorization code flow
- MySQL identity persistence and restart behavior
- Identity health and browser routes

## Defect Handling

- Missing evidence or criteria: blocked, do not infer pass
- Version or scope mismatch: failed/blocking
- Component defect: keep QA or return to DEPLOYED, then owner approves development reopening
- Pass: QA_DONE after report and state consistency validation
