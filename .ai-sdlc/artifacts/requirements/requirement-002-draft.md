# Requirement Specification

- Requirement ID: requirement-002
- Artifact: requirement-002-draft.md
- Original Prompt: requirement-002-original.txt
- Draft Version: 1
- Status: approved
- Approved by: owner
- Approved at: 2026-12-18T18:18:48Z

## Overview

GX Bank users must be able to register and authenticate through Keycloak. Registration and login pages must use a consistent Tailwind-based visual theme shared visually with the GX Bank dashboard. Authentication must use the OIDC Authorization Code Flow with PKCE for browser users.

## Business Goal

Provide secure identity registration and authentication for the GX Banking application while preserving a consistent registration, login, and dashboard experience.

## In Scope

- A new `gx-identity-server` application repository.
- A custom Keycloak image based on the exact approved Keycloak `26.0.5` constraint.
- Keycloak realm and public browser client configuration imported from source-controlled JSON.
- Keycloak registration and login pages using a custom GX theme.
- Tailwind-based styling for the registration/login theme and the React dashboard.
- Duplicate copies of the approved Tailwind theme configuration and design tokens in `gx-identity-server` and `gx-bank-ui` for the initial implementation.
- MySQL persistence for Keycloak identity data.
- Local MySQL credentials `root/root` for this requirement's local environment.
- Registration fields for username, email, password, and password confirmation.
- Duplicate-email registration rejected with a clear conflict response/message.
- Browser authentication with OIDC Authorization Code Flow and PKCE.
- Redirect from successful registration to login or an authenticated session.
- Logout capability.
- Protected GX backend routes and Gateway bearer-token validation.
- Docker Compose topology for MySQL, Keycloak, Gateway, backend, and frontend.
- Exact approved health and browser verification evidence.

## Out of Scope

- Social identity providers.
- Password reset, email verification, MFA, organization administration, and account recovery unless introduced by a later approved requirement.
- Shared npm CSS-package creation or a single runtime-imported CSS package across `gx-identity-server` and `gx-bank-ui`.
- React components inside the Keycloak theme.
- CDN-hosted Tailwind or runtime Tailwind generation in production containers.
- Production identity deployment, external identity-provider federation, or public certificate/domain configuration.
- Moving existing requirement-001 dashboard behavior into another repository.

## Functional Requirements

| ID     | Requirement                                                                                                        | Priority | Acceptance Criteria                                                                                                                       |
| ------ | ------------------------------------------------------------------------------------------------------------------ | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| FR-001 | A new GX Bank user can open the registration page and submit username, email, password, and password confirmation. | Must     | A valid registration creates the user in Keycloak/MySQL and the user is shown a success or login continuation result.                     |
| FR-002 | Registration must reject a duplicate email address.                                                                | Must     | A duplicate-email submission fails clearly and no duplicate Keycloak user is created.                                                     |
| FR-003 | Registration must reject invalid or mismatched passwords.                                                          | Must     | Invalid or mismatched password data is rejected with visible validation feedback.                                                         |
| FR-004 | A registered user can log in through the GX Keycloak realm in a browser.                                           | Must     | The browser completes OIDC Authorization Code Flow with PKCE and receives an authenticated session.                                       |
| FR-005 | Registration must lead to login or an authenticated dashboard session.                                             | Must     | Successful registration provides a usable login continuation and no account is left unable to authenticate.                               |
| FR-006 | Users must be able to log out.                                                                                     | Must     | Logout ends the browser session and prevents subsequent protected dashboard/API access until login is repeated.                           |
| FR-007 | The Gateway/backend must accept authenticated bearer tokens.                                                       | Must     | Protected GX routes accept a valid Keycloak token and reject missing, expired, or invalid tokens.                                         |
| FR-008 | Realm and client configuration must be source-controlled and importable at Keycloak startup.                       | Must     | The GX realm/client configuration is present in `gx-identity-server` and imported during controlled startup.                              |
| FR-009 | Realm configuration changes must reconcile on startup.                                                             | Must     | The controlled startup process updates/imports the GX realm configuration according to the approved local import strategy.                |
| FR-010 | The custom login and registration theme must use Tailwind-generated CSS.                                           | Must     | Login/register pages use compiled Tailwind CSS and no CDN or runtime Tailwind generation.                                                 |
| FR-011 | Login, registration, and dashboard styling must remain visually aligned.                                           | Must     | Theme and dashboard use the approved duplicate design tokens with consistent color, typography, spacing, radius, button, and form states. |

## Non-Functional Requirements

| ID      | Requirement                                                                                | Priority | Acceptance Criteria                                                                                                                                          |
| ------- | ------------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| NFR-001 | Use exact approved runtime constraints.                                                    | Must     | Keycloak `26.0.5`, MySQL `8.0.44`, Docker Engine `27.4.0`, Docker CLI `29.1.1`, Docker Compose `2.39.2`, Java `17.0.17`, React/Vite/TypeScript remain exact. |
| NFR-002 | Store secrets outside source control.                                                      | Must     | Realm JSON, Compose, theme source, and Git contain no real passwords/private keys.                                                                           |
| NFR-003 | Registration and login pages must be responsive.                                           | Must     | Mobile and desktop viewport validation completes without layout overflow or unusable controls.                                                               |
| NFR-004 | Authentication responses must provide sanitized failures.                                  | Must     | Invalid credentials, duplicate email, and expired/invalid tokens do not expose secrets or internal stack details.                                            |
| NFR-005 | MySQL identity persistence must be service-owned and isolated.                             | Must     | Keycloak uses MySQL through Compose networking; no application service accesses Keycloak's identity database directly.                                       |
| NFR-006 | Login, registration, and protected API traffic must preserve correlation where applicable. | Must     | Browser request IDs and trace context remain observable across frontend, Gateway, and backend.                                                               |

## Actors and Roles

- Anonymous visitor
- Registered GX Bank user
- Keycloak administrator
- Frontend developer
- Backend developer
- Infrastructure developer
- Identity server developer
- QA reviewer
- Owner/deployment approver

## User Stories

- As a new visitor, I can register for GX Bank with a username, email, and password.
- As a registered visitor, I can log in through Keycloak using PKCE without storing an insecure secret in browser code.
- As an authenticated user, I can access protected GX Bank dashboard/backend routes.
- As a user, I can log out and end my authenticated session.
- As an owner/operator, I can start Keycloak and MySQL reproducibly in Docker Compose.

## Assumptions

- Registration is performed through the Keycloak custom registration page.
- Keycloak is the identity authority and stores its realm configuration/persistence in MySQL.
- The GX Bank frontend uses browser PKCE Authorization Code Flow.
- The local environment uses MySQL root credentials `root/root` for this requirement.
- Duplicate email is the resolved duplicate-registration rule.
- Keycloak realm import reconciliation overwrites/updates GX realm configuration during controlled startup.
- Tailwind exact version remains architecture/constraint work; no exact Tailwind version is approved by this requirement draft until constraints catalog approval.
- Email verification, MFA, password reset, social login, account recovery, and external identity federation are excluded unless separately approved.

## Constraints

- Keycloak `26.0.5`.
- MySQL `8.0.44`.
- Docker context `colima`, Docker Engine `27.4.0`, Docker CLI `29.1.1`, Docker Compose `2.39.2`.
- Java `17.0.17`, Spring Boot `3.5.7`, Spring Cloud `2025.0.1`, Maven `3.8.8` where backend work applies.
- React, Vite, TypeScript, Node.js `20.11.1`, npm `10.2.4`, Playwright.
- OIDC Authorization Code Flow with PKCE.
- Tailwind CSS must use the same approved version and duplicated design-token values in identity and frontend repositories.
- Secret values remain outside Git and Compose source except owner-approved local `.env` handling.

## Dependencies

- `gx-identity-server` repository must exist and contain custom image/theme/realm assets.
- `gx-infra` must provide MySQL and Keycloak Compose topology.
- `gx-bank-ui` must implement browser PKCE login and protected session handling.
- `gx-gateway` must route browser login/configuration and protected backend traffic.
- `gx-api-*` repositories must validate OIDC bearer tokens for protected routes.
- Tailwind exact version and design-token approval must precede implementation constraints.
- Identity developer/reviewer/QA agent support and repository guideline registration may be required before Ticket planning.

## Open Questions

| ID   | Question                                         | Status   | Resolution                                                                                                      |
| ---- | ------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------------------------- |
| None | No unresolved requirement clarification remains. | Resolved | Exact implementation versions and identity configuration are deferred to architecture and constraints approval. |

## Resolved Clarifications

| ID        | Question                                               | Owner Answer                                                                                         | Applied To                               |
| --------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| C-002-001 | What identity repository should own Keycloak?          | Create separate `gx-identity-server`.                                                                | Architecture/repository planning.        |
| C-002-002 | What image startup strategy should be used?            | Build a custom identity image from exact Keycloak `26.0.5`; import realm JSON in controlled startup. | Identity Docker/image scope.             |
| C-002-003 | How should duplicate email registration be handled?    | Reject duplicate email with a clear conflict.                                                        | Registration requirements.               |
| C-002-004 | What local MySQL credentials are used?                 | Username `root`, password `root`.                                                                    | Local infrastructure scope.              |
| C-002-005 | Which login flow should the browser use?               | OIDC Authorization Code Flow with PKCE.                                                              | Frontend/Gateway/backend security scope. |
| C-002-006 | How should Tailwind be shared initially?               | Duplicate Tailwind configuration and design-token copies in identity and frontend repositories.      | Repository styling scope.                |
| C-002-007 | Should a shared runtime CSS package be introduced now? | No.                                                                                                  | Initial implementation scope.            |
| C-002-008 | How should realm JSON changes be handled locally?      | Reconcile/update the GX realm during controlled startup.                                             | Identity startup behavior.               |

## Acceptance Summary

A visitor can register with username, email, password, and confirmation through a GX-branded Keycloak page. Duplicate email registration is rejected. After successful registration, the visitor can authenticate through Keycloak using PKCE and receive an authenticated GX banking session. The dashboard and login/registration pages use visually consistent Tailwind-generated styling. Keycloak data persists in MySQL and the custom Keycloak image starts reproducibly through Docker Compose. Protected backend routes accept valid Keycloak bearer tokens and reject invalid or missing tokens.

## Approval

- Status: approved
- Approved by: owner
- Approved at: 2026-12-18T18:18:48Z
