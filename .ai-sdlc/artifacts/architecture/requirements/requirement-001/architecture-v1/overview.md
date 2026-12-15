# Architecture Overview

- Requirement ID: requirement-001
- Architecture Version: architecture-v1
- Status: draft

## Project Summary

Architecture-v1 enables an anonymous browser visitor to read `Hello, this is GX Bank` on the home-page dashboard. The message is delivered by a public REST/JSON operation through Spring Cloud Gateway, with no authentication or runtime update mechanism.

## Architectural Summary

- `gx-lib-api-account` defines the public OpenAPI operation and immutable `DashboardMessage` response schema.
- `gx-api-account` implements the generated contract and serves the static message.
- `gx-gateway` exposes the public route to browser traffic and owns CORS.
- `gx-bank-ui` calls the operation through the Gateway and renders the exact message on `/`.
- `gx-infra` provides local Compose orchestration for the frontend, Gateway, backend, and approved observability capabilities.

The architecture does not introduce persistence. The message may be code-backed or immutable deployment configuration and must remain unchanged until redeployment.

## Requirements Traceability

| Requirement ID | Architecture Decision                                                          | Document      |
| -------------- | ------------------------------------------------------------------------------ | ------------- |
| FR-001         | Public home route renders the exact API-returned message                       | `frontend.md` |
| FR-002         | Generated OpenAPI operation is served by `gx-api-account` through `gx-gateway` | `backend.md`  |
| FR-003         | Static message value; no runtime administration or update API                  | `backend.md`  |
| NFR-001        | Public route bypasses OIDC bearer authentication in all environments           | `backend.md`  |

## Component Map

- Contract: `gx-lib-api-account`
- Backend: `gx-api-account`
- Gateway: `gx-gateway`
- Frontend: `gx-bank-ui`
- Infrastructure: `gx-infra`
- Contract impact: `contract-impact.yaml`

## Dependency Compatibility

The contract is additive for the initial account API. `gx-api-account` and `gx-bank-ui` must compile against `com.gx:gx-lib-api-account:1.0.0`. `gx-gateway` must route the public operation, and `gx-infra` must validate full Compose connectivity.

## Risks

- Repository source on `main` may not yet contain implementation scaffolding for this requirement.
- Public security configuration could accidentally inherit an authenticated default.
- CORS or generated SDK mismatch could prevent browser delivery even when the backend is healthy.
- Gateway route changes could expose an internal backend endpoint or omit public access.

## Open Questions

No unresolved requirement questions remain. Exact architecture operations are implementation choices and must be represented in the approved contract.

## Approval

- Status: pending
- Approved by:
- Approved at:
