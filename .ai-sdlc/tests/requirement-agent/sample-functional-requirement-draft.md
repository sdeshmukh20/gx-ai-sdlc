# Requirement Specification

- Requirement ID: test-functional-requirement
- Artifact: sample-functional-requirement-draft.md
- Original Prompt: sample-functional-requirement-original.txt
- Draft Version: 1
- Status: awaiting-test-review

## Overview

Provide a browser-based task management application for authenticated users.

## Business Goal

Allow users to privately manage their own tasks through a browser interface.

## In Scope

- Create tasks.
- View tasks belonging to the signed-in user.
- Edit task title, description, due date, and status.
- Mark tasks as complete.
- Delete tasks.
- Authenticate users through Keycloak OIDC.
- Expose REST APIs through Spring Cloud Gateway.
- Provide Docker Compose local deployment.

## Out of Scope

- Cross-user task sharing.
- Team or workspace administration.
- External task synchronization.
- Production cloud deployment.

## Functional Requirements

| ID     | Requirement                                                                                                | Priority | Acceptance Criteria                                               |
| ------ | ---------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------- |
| FR-001 | An authenticated user can create a task with a title, optional description, optional due date, and status. | Must     | A valid task is persisted and appears in the user's task list.    |
| FR-002 | A signed-in user can view only tasks owned by that user.                                                   | Must     | The task list contains no tasks owned by another user.            |
| FR-003 | A user can edit a task title, description, due date, and status.                                           | Must     | Saved changes appear in the task detail and task list.            |
| FR-004 | A user can mark a task complete.                                                                           | Must     | The task status changes to complete and is retained after reload. |
| FR-005 | A user can delete one of their tasks.                                                                      | Must     | The task is removed and cannot be retrieved by that user.         |
| FR-006 | Unauthenticated requests to protected APIs are rejected.                                                   | Must     | The API returns an authentication failure response.               |

## Non-Functional Requirements

| ID      | Requirement                                                       | Priority | Acceptance Criteria                                                |
| ------- | ----------------------------------------------------------------- | -------- | ------------------------------------------------------------------ |
| NFR-001 | Browser APIs must use REST and JSON through Spring Cloud Gateway. | Must     | Browser network requests resolve through Gateway routes.           |
| NFR-002 | Authentication must use Keycloak OIDC.                            | Must     | Protected routes require a valid Keycloak bearer token.            |
| NFR-003 | Local deployment must use Docker Compose.                         | Must     | The complete local system starts with a documented single command. |

## Actors and Roles

- Authenticated task owner
- Keycloak identity provider

## User Stories

- As an authenticated user, I can create a task so I can track work.
- As an authenticated user, I can edit or complete my tasks.
- As an authenticated user, I can delete tasks I no longer need.

## Assumptions

- The application is for one signed-in user per task owner context.
- Status values are to be defined during Solution Architecture.
- The user interface is a browser application.

## Constraints

- Java 21.0.8
- Spring Boot 3.5.x
- Spring Cloud 2025.0.1
- Spring Cloud Gateway
- Apache Maven 3.8.8
- MySQL 8.0.44
- Keycloak 26.0.5
- TypeScript, Node.js 20.11.1, npm 10.2.4, React, and Vite
- Docker Engine 29.1.1, Docker CLI 29.1.1, and Docker Compose 2.39.2

## Dependencies

- Keycloak realm and OIDC client configuration
- Gateway route configuration
- Service-owned task database
- Docker Compose infrastructure

## Open Questions

| ID   | Question                                          | Status   | Resolution                                               |
| ---- | ------------------------------------------------- | -------- | -------------------------------------------------------- |
| None | No unresolved clarification questions identified. | Resolved | Sample requirement is sufficiently complete for testing. |

## Resolved Clarifications

| ID   | Question                                   | Owner Answer                                              | Applied To |
| ---- | ------------------------------------------ | --------------------------------------------------------- | ---------- |
| None | No clarification interaction was required. | The sample prompt was complete enough to refine directly. | Test draft |

## Acceptance Summary

The Requirement Agent test passes when the exact prompt remains unchanged, the formal draft contains functional and non-functional requirements, and no application code or downstream agent artifact is created.

## Approval

- Status: pending-test-review
- Approved by:
- Approved at:
