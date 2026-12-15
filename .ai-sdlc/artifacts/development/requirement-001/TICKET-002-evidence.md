# TICKET-002 Development Evidence

- Requirement: requirement-001
- Architecture: architecture-v1
- Ticket: TICKET-002
- Specialist: BE_API_SPEC
- Repository: gx-lib-api-account
- Story branch: story/TICKET-002-public-dashboard
- Epic branch: feature/TICKET-001-dash
- Status: DEPLOYED
- Recorded at: 2026-12-15T16:00:00Z

## Branch and Source Verification

- origin/main: e674e0fa4fb4cfd9499648aefd803699dab00bcd
- Pre-change main and origin/main matched.
- Pre-change worktree was clean.
- Origin fetched and main updated with merge --ff-only.
- Epic branch created from main.
- Story branch created from the Epic branch.

## Exact Toolchain Evidence

- Java: 17.0.17 Zulu (OpenJDK build 17.0.17+10-LTS)
- Maven: 3.8.8
- Node.js: v20.11.1
- npm: 10.2.4
- Java OpenAPI Generator: 7.16.0
- TypeScript OpenAPI Generator CLI: 7.14.0

## Contract Artifact

- Maven coordinates: com.gx:gx-lib-api-account:1.0.0
- JAR: target/gx-lib-api-account-1.0.0.jar
- JAR resource: openapi/gx-api-account.yaml
- JAR example: openapi/examples/dashboard-message.json
- Maven result: BUILD SUCCESS
- Local Maven install: com/gx/gx-lib-api-account/1.0.0

## Exact OpenAPI Verification

- OpenAPI version: 3.0.3
- Operation ID: getDashboardMessage
- Method: GET
- Path: /api/public/dashboard-message
- Security: anonymous (security: [])
- Response: 200
- Content-Type: application/json
- Schema: DashboardMessage
- Property: dashboardMessage
- Exact static text: Hello, this is GX Bank
- Reusable $ref resolved to #/components/schemas/DashboardMessage
- Positive exact assertions passed.
- Negative drift assertions for operation ID and static text passed.

## Java Generation Evidence

- OpenAPI Generator Java plugin: 7.16.0
- Generated model: com.gx.account.model.DashboardMessage
- Generated property: dashboardMessage
- Generated API operation: getDashboardMessage

## TypeScript SDK Evidence

- OpenAPI Generator CLI: 7.14.0
- Generated API: PublicDashboardApi.getDashboardMessage
- Generated model: DashboardMessage
- Generated property: dashboardMessage: string

## Scope and Repository State

- No TICKET-003 implementation was added.
- No backend, Gateway, frontend, infrastructure, database, or runtime update work was added.
- Commit d52adfe was pushed.
- PR #1 was merged into feature/TICKET-001-dash at merge commit 1f07583.
- No remote Maven publication was performed.
- No application runtime deployment was required for this API-spec Ticket.

## PR and Deployment Confirmation

- PR number: 1
- PR state: MERGED
- Story branch: story/TICKET-002-public-dashboard
- Epic branch: feature/TICKET-001-dash
- Merge commit: 1f07583cfb99c074f766bba684565cea8b6efc91
- Maven artifact availability: com.gx:gx-lib-api-account:1.0.0 available locally
- JAR resource: openapi/gx-api-account.yaml
- Owner confirmation: confirmed by owner at 2026-12-15T19:53:22Z
- Final status: DEPLOYED
