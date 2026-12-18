# Ticket Plan: requirement-002

- Architecture: architecture-v3
- Sequential approval mode: enabled
- Planning unit: exactly one ticket
- TDD policy: exactly one TDD per ticket; exactly one ticket per TDD

## Approved Tickets

- TICKET-008: GX Bank Identity and Authentication Epic — APPROVED
- TICKET-009: Configure Local Identity Infrastructure Prerequisites — APPROVED
- TICKET-010: Implement Custom Identity Server and gxbank Realm — APPROVED
- TICKET-011: Implement Frontend OIDC PKCE Authentication — APPROVED
- TICKET-012: Implement Gateway OIDC CORS and Protected-Route Policy — APPROVED
- TICKET-013: Implement Backend OIDC Bearer Validation — APPROVED

## Next Ticket

- Scope complete: no additional Ticket or TDD remains required for architecture-v3.
- The Ticket set covers the approved Epic, infrastructure, identity, frontend, Gateway, and backend component scope.
- No contract Ticket is required because architecture-v3 reports no API operation or shared component change.
- TICKET-008 remains the hierarchy Epic and is not a blocking implementation dependency.

## Scope Decision

TICKET-013 is the next explicit architecture-v3 backend component work. It owns bearer/OIDC validation in `gx-api-account`, preserves explicitly public routes, validates issuer/audience/signature/expiry/not-before, adds sanitized 401/403 behavior and request-ID correlation, and verifies unchanged OpenAPI contract compatibility.

TICKET-010 is a real implementation prerequisite because TICKET-013 validates tokens issued by the `gxbank` realm and `gxweb` public-client context. TICKET-010 must reach DEPLOYED before TICKET-013 enters IN_PROGRESS. TICKET-009 remains the indirect INFRA prerequisite for TICKET-010. TICKET-012 is a sibling Gateway policy Ticket and is not a blocking backend implementation dependency. TICKET-008 is the hierarchy Epic and is not a blocking implementation dependency.

No frontend, identity, infrastructure, Gateway, or contract implementation scope is included in TICKET-013. The API contract impact remains unchanged and no contract work is inferred.

## Sequential Approval Gate

- TDD-006 exists and maps only to TICKET-013.
- TICKET-013 is APPROVED by owner at 2026-12-19T00:00:00Z.
- No additional ticket or TDD remains required for architecture-v3 scope.
- TICKET-012 remains APPROVED and no lifecycle state change is inferred.

## Architecture Activation

- Requirement: requirement-002
- Architecture: architecture-v3
- Approval metadata: owner approved at 2026-12-18T18:41:57Z
- Superseded architecture: architecture-v2, unchanged and immutable
- Runtime-profile activation remains separate; this planning pass does not activate local ports or start services.
