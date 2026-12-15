# Ticket Plan: requirement-001

- Architecture: architecture-v1
- Sequential approval mode: enabled
- Planning unit: exactly one ticket
- TDD policy: exactly one TDD per ticket; exactly one ticket per TDD

## First Ticket

- ID: TICKET-001
- Title: GX Bank Public Dashboard Contract
- Hierarchy: EPIC
- Label: CONTRACT
- Secondary label: VALIDATION
- Repository/target: gx-lib-api-account
- Status: approved
- TDD: TDD-001

## Approved First Ticket

- ID: TICKET-001
- Status: approved by owner at 2026-12-15T12:36:09Z

## Next Ticket

- ID: TICKET-002
- Title: Publish Public Dashboard OpenAPI Contract
- Hierarchy: STORY
- Label: CONTRACT
- Secondary label: VALIDATION
- Parent: TICKET-001
- Repository/target: gx-lib-api-account
- Status: approved
- TDD: TDD-002

## Approved Second Ticket

- ID: TICKET-002
- Status: approved by owner at 2026-12-15T12:42:24Z

## Next Ticket

- ID: TICKET-003
- Title: Implement Public Dashboard Backend Operation
- Hierarchy: STORY
- Label: BE
- Secondary labels: CONTRACT, VALIDATION
- Parent: TICKET-001
- Repository/target: gx-api-account
- Status: approved
- TDD: TDD-003
- Blocking dependency: TICKET-002, required state approved

## Approved Third Ticket

- ID: TICKET-003
- Status: approved by owner at 2026-12-15T12:45:35Z

## Next Ticket

- ID: TICKET-004
- Title: Configure Public Dashboard Gateway Route
- Hierarchy: STORY
- Label: GATEWAY
- Secondary labels: CONTRACT, VALIDATION
- Parent: TICKET-001
- Repository/target: gx-gateway
- Status: approved
- TDD: TDD-004
- Blocking dependency: TICKET-003, required state DEV_DONE

## Approved Fourth Ticket

- ID: TICKET-004
- Status: approved by owner at 2026-12-15T12:51:02Z

## Next Ticket

- ID: TICKET-005
- Title: Implement Public Dashboard Frontend
- Hierarchy: STORY
- Label: FE
- Secondary labels: CONTRACT, VALIDATION
- Parent: TICKET-001
- Repository/target: gx-bank-ui
- Status: approved
- TDD: TDD-005

## Approved Fifth Ticket

- ID: TICKET-005
- Status: approved by owner at 2026-12-15T12:50:48Z

## Next Ticket

- ID: TICKET-006
- Title: Deploy GX Dashboard Stack Locally
- Hierarchy: STORY
- Label: INFRA
- Secondary label: VALIDATION
- Parent: TICKET-001
- Repository/target: gx-infra
- Status: approved
- TDD: TDD-006

## Approved Sixth Ticket

- ID: TICKET-006
- Status: approved by owner at 2026-12-15T13:06:36Z

## Complete Ticket Set Approval

- Status: approved by owner at 2026-12-15T13:09:04Z
- Tickets: TICKET-001 through TICKET-006
- TDDs: TDD-001 through TDD-006

## Ticket Set Completion

All six implementation tickets have been individually approved. No additional ticket or TDD is required by the approved architecture scope.

The complete ticket set now requires explicit owner approval before Ticket phase completion and Development can start.

## Scope Decision

TICKET-001 is the first sequential Epic for the contract-library work. It owns publication of `com.gx:gx-lib-api-account:1.0.0`, definition of `getDashboardMessage`, HTTP contract `GET /api/public/dashboard-message`, the reusable `DashboardMessage` schema and `dashboardMessage` property, exact static text `Hello, this is GX Bank`, and contract validation.

TICKET-002 performs the contract implementation and publication work under the TICKET-001 Epic. It publishes `com.gx:gx-lib-api-account:1.0.0`, adds `getDashboardMessage`, validates Java/TypeScript generation, and produces contract evidence.

TICKET-003 owns the backend implementation in `gx-api-account`. It consumes contract `com.gx:gx-lib-api-account:1.0.0`, implements `getDashboardMessage`, enables anonymous access, and verifies exact static response text.

TICKET-004 configures only `gx-gateway`: explicit public route, anonymous security, CORS, upstream target, and request-ID propagation. Backend implementation is already covered by TICKET-003.

TICKET-005 owns public frontend implementation. It generates the exact contract SDK, calls through the Gateway, renders exact text, and covers loading/unavailable states.

TICKET-006 owns local Compose deployment for contract, frontend, Gateway, and backend components. It defines health startup, network isolation, host-published ports, configuration, and public dashboard verification.

Browser integration testing waits for TICKET-004 deployment; contract SDK development waits for TICKET-002 approval and artifact availability.

No additional ticket or TDD is created in this planning pass.

## Reopened Scope: TICKET-007

- TICKET-007 is an INFRA Story under TICKET-001.
- It verifies Docker Engine/Compose and creates the application network.
- It starts only dependencies declared by TICKET-003.
- TICKET-003 remains blocked until TICKET-007 is DEPLOYED.
- TICKET-006 remains the full-stack local deployment Story.
- No additional ticket or TDD is created beyond TICKET-007/TDD-007 in this pass.

## TICKET-007 Approval

- ID: TICKET-007
- Status after approval: BACKLOG
- Prerequisite state: OPEN pending deployment evidence
- Required state: DEPLOYED
- Approved by: owner
- Approved at: 2026-12-15T14:05:41Z
- TDD: TDD-007

TICKET-003 remains blocked until TICKET-007 is executed and DEPLOYED with Docker, network, dependency, and cleanup evidence.

## Complete Ticket Set Reapproval

- Status: approved
- Approved by: owner
- Approved at: 2026-12-15T14:22:07Z
- Tickets: TICKET-001 through TICKET-007
- TDD mappings: TDD-001 through TDD-007
- TICKET-007 remains BACKLOG pending DEPLOYED evidence
