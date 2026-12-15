# Development Plan Draft

- Requirement ID: requirement-001
- Architecture Version: architecture-v1
- Status: deployed
- Assigned Ticket: TICKET-006
- Next Required Action: Epic feature branch PR review/merge to main and owner release confirmation
- Specialist Agent: INFRA
- Owner Scope: INFRA
- Repository/Target: gx-infra

## Initial Implementation Sequence

1. Complete `TICKET-007` prerequisite infrastructure in `gx-infra`.
   - Verify Docker context `colima`, Engine `27.4.0`, Docker CLI `29.1.1`, and Docker Compose `2.39.2` availability.
   - Create or verify the dedicated GX application network.
   - Start only dependencies declared by `TICKET-003` and architecture-v1.
   - Verify dependency health or reachability.
   - Leave the backend application container stopped or absent.
   - Record Docker, network, dependency, and cleanup evidence.
   - Reach `DEPLOYED` before `TICKET-003` begins.

2. Complete `TICKET-002` in `gx-lib-api-account`.
   - Publish `com.gx:gx-lib-api-account:1.0.0`.
   - Define `getDashboardMessage` for `GET /api/public/dashboard-message`.
   - Define `DashboardMessage.dashboardMessage` and exact text `Hello, this is GX Bank`.
   - Validate OpenAPI syntax and Java/TypeScript SDK generation.

3. Complete `TICKET-003` in `gx-api-account` after `TICKET-002` is approved and contract artifact is available and `TICKET-007` reaches `DEPLOYED`.
   - Consume the exact `1.0.0` contract artifact.
   - Implement the generated public dashboard operation.
   - Return HTTP `200 application/json` with the exact static message.
   - Preserve `X-Request-ID` and add public-route tests.

4. Complete `TICKET-004` in `gx-gateway` after `TICKET-003` reaches `DEV_DONE`.
   - Route `GET /api/public/dashboard-message` to `gx-api-account`.
   - Preserve public anonymous access.
   - Enable approved local CORS and request-ID forwarding.

5. Complete `TICKET-005` in `gx-bank-ui` after the contract gate and Gateway deployment gate are satisfied.
   - Generate the TypeScript-Axios SDK from `1.0.0`.
   - Call the public operation through `VITE_GATEWAY_BASE_URL`.
   - Render exact text on `/` with loading and unavailable states.
   - Add component and Playwright browser tests.

6. Complete `TICKET-006` in `gx-infra` after component Stories reach their declared states.
   - Orchestrate frontend, Gateway, and backend in Docker Compose.
   - Publish only frontend and Gateway host ports.
   - Keep backend internal and define health-based startup dependencies.
   - Verify the public dashboard flow and cleanup evidence.

## Repository Boundaries

- `gx-lib-api-account`: contract publication and validation work is assigned to `TICKET-002`.
- `gx-api-account`: public REST behavior and tests are assigned to `TICKET-003`.
- `gx-gateway`: public route, CORS, correlation, and health behavior are assigned to `TICKET-004`.
- `gx-bank-ui`: React/Vite home-page integration and browser tests are assigned to `TICKET-005`.
- `gx-infra`: Docker/Compose, application-network, and declared dependency prerequisites are assigned to `TICKET-007`; the local full-stack Compose topology is assigned to `TICKET-006`.

## Validation Draft

- Contract: Maven package and Java/TypeScript generation validation.
- Backend: `mvn clean test` and public anonymous endpoint verification.
- Gateway: `mvn clean test package` and public route/CORS/request-ID verification.
- Frontend: `npm install && npm run build` plus component and Playwright tests.
- Infrastructure: `docker compose up --build -d`, health verification, public curl verification, and cleanup.
- Public verification: anonymous `GET /api/public/dashboard-message` returns exact approved message.
- Infrastructure prerequisite: verify Docker Engine/Compose versions, application-network reuse, declared dependency health, backend-container absence, and cleanup evidence for `TICKET-007`.

## Explicit Exclusions

- No implementation outside the approved Ticket/TDD scope.
- No protected authentication feature for the public dashboard operation.
- No dynamic message updates or message administration.
- No database provisioning or dashboard persistence.
- No silent platform or dependency substitution outside the constraint catalog.

## Framework Status

The uniform Development structure is available:

- Coordinator `.github/agents/development-coordinator.agent.md`
- BE specialist `.github/agents/be-developer.agent.md`
- FE specialist `.github/agents/fe-developer.agent.md`
- INFRA specialist `.github/agents/infra-developer.agent.md`
- Central summary template `.ai-sdlc/templates/development-summary.md`

All execution, branching, deployment, approval, and artifact-scope rules remain centralized in `.ai-sdlc/config/development.yaml`. Application implementation must wait until the Development workflow is explicitly started and the first eligible Ticket is assigned.

## Coordinator Assignment

TICKET-002 is DEPLOYED and the exact `com.gx:gx-lib-api-account:1.0.0` contract is locally available.
TICKET-004 is DEPLOYED and the Gateway route/health evidence is satisfied.
Architecture-v1 is active, `gx-bank-ui` is registered as an eligible application repository, and TICKET-005 is BACKLOG with one FE primary component label.
The dependency cycle is acyclic and both blocking dependencies are satisfied.
The Development Coordinator assigned TICKET-005 to the FE specialist.
The local environment has exactly one active specialist, FE, and exactly one active Ticket, TICKET-005, with no lock conflict.
Story branch `story/TICKET-005-public-dash` and implementation preflight remain pending until Git source verification and branch creation are completed.
Commit, push, and pull-request gates remain subject to separate owner approval.
