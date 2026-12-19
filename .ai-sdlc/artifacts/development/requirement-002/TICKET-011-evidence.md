# TICKET-011 Development Evidence

- Requirement: requirement-002
- Ticket: TICKET-011
- TDD: TDD-004
- Repository: gx-bank-ui
- Epic branch: feature/TICKET-008-identity
- Story branch: story/TICKET-011-frontend-auth
- Lifecycle: DEV_DONE

## Validation

- React: 18.3.1
- Node: 20.11.1
- npm: 10.2.4
- Tailwind: 3.4.17
- Unit tests: 6 passed
- Build: passed
- Lint: 0 errors; 3 generated-file warnings
- PKCE: S256
- Realm: gxbank
- Public client: gxweb
- Issuer: http://localhost:8180/realms/gxbank
- Login redirect: http://localhost:5173/
- Logout redirect: http://localhost:5173/

## Local Consistency Check

- Registration: successful synthetic user registration persisted in MySQL
- Sign-in token exchange: HTTP 200
- Reload: authenticated state and token storage preserved
- Logout: token storage cleared and Sign-in/Register controls restored
- Dashboard API: unavailable until Gateway/backend local deployment

## PR Merge Record

- PR: https://github.com/sdeshmukh20/gx-bank-ui/pull/3
- PR number: 3
- Story commit: 2821f24fdce134e72227f10c49dcea30d55d4597
- Merge commit: 9bf2762a4ab3d6d9e819ebd12b70de21b322047d
- Source branch: story/TICKET-011-frontend-auth
- Target Epic branch: feature/TICKET-008-identity
- Merge timestamp: 2026-12-19T09:44:59Z
- Deployment status: pending owner confirmation

## TICKET-011 Local Docker Deployment Evidence

- Deployment timestamp: 2026-12-19T09:51:44Z
- Owner confirmation: approved by owner for gx-bank-ui only
- Epic branch: feature/TICKET-008-identity
- Epic branch cleanliness: clean; HEAD contains merge commit 9bf2762a4ab3d6d9e819ebd12b70de21b322047d
- PR provenance: PR 3 merged into feature/TICKET-008-identity at merge commit 9bf2762a4ab3d6d9e819ebd12b70de21b322047d
- Ticket lifecycle: remains DEV_DONE; deployment lifecycle transition not performed by Local Docker Agent
- Docker context: colima
- Compose project: gx-app
- Compose service: gx-bank-ui
- Redacted configuration hash: b5cfbce229e193400b09ecdf0a371125ef9de683b369e3e7383c478681f8f78d
- Image: gx-bank-ui:ticket-011-local
- Image ID: sha256:1b8d48e154042adac7b3935f0a6472222c1595ad57e134ff3e3f0ae406aa18d7
- Container: gx-bank-ui-ticket-011
- Container ID: 11a3230b53411f28ce5bc9523604b0229a3a7c61589e92bfb34c8de5d4eac
- Health: healthy
- Container status: running
- Host port: 5173
- Container port: 5173
- Host root HTTP: 200
- Issuer discovery HTTP: 200
- Issuer: http://localhost:8180/realms/gxbank
- PKCE client: gxweb
- PKCE challenge method: S256
- Post-login redirect: http://localhost:5173/
- Post-logout redirect: http://localhost:5173/
- Browser verification: Sign in visible; Register visible; Sign out visible
- Login browser configuration: gxweb, S256, redirect http://localhost:5173/
- Register browser configuration: gxweb, redirect http://localhost:5173/
- Logout browser configuration: gxweb, post_logout_redirect_uri http://localhost:5173/
- Dependencies: MySQL and Keycloak already healthy; Gateway/backend not started
- Automatic dependency start: none; gx-bank-ui started with --no-deps
- Cleanup: container and image preserved; no prune/down/remove performed; ad-hoc Vite process stopped

## Owner-Confirmed Deployment Refresh - 2026-12-19T16:30:51.722Z

- Lifecycle deployment: DEV_DONE -> DEPLOYED
- Owner confirmation: approved by owner for gx-bank-ui only
- Docker context: colima
- Compose project: gx-infra
- Compose service: gx-bank-ui
- Redacted configuration hash: 5cf69b8238fc694824b3e662c63eab656a72581fcab3ed56ed033b31ff047664
- Image: gx-bank-ui:ticket-011-local
- Image ID: sha256:4732b2cc14ab561f9c2663a257847dabf3879aa504062628f4f0638f5c6f82e8
- Container: gx-bank-ui-ticket-011
- Container ID: 064ccedf4852
- Health: healthy
- Host port/container port: 5173/5173
- Frontend root: HTTP 200
- Issuer discovery: HTTP 200
- Issuer: http://localhost:8180/realms/gxbank
- PKCE client: gxweb
- PKCE challenge method: S256
- Dependencies: MySQL and Keycloak remained running; Gateway/backend were not started
- Automatic dependency start: none; start used --no-deps
- Retention: container and image preserved; no prune/down/remove
- FE QA lifecycle: DEPLOYED -> QA -> QA_DONE
- FE QA report: .ai-sdlc/artifacts/qa/requirement-002/TICKET-011-qa-report.md
- FE QA result: passed
