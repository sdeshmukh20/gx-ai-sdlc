---
name: identity-guidelines
description: "Apply approved gx-identity-server development guidelines for Keycloak custom images, themes, realm JSON, Tailwind, MySQL, registration, login, logout, and PKCE."
user-invocable: false
disable-model-invocation: false
---

# Identity Server Developer Guidelines

Applies to `gx-identity-server`.

## Responsibility

- Build a reproducible custom Keycloak image.
- Own Keycloak realm/client configuration JSON.
- Own login, registration, logout, and custom theme assets.
- Maintain Tailwind build configuration and compiled CSS.
- Configure MySQL persistence and startup import behavior.
- Never implement GX REST business APIs or backend domain logic.

## Project Structure

```text
Dockerfile
themes/gx/
realm/gx-realm.json
tailwind.config.js
src/theme.css
package.json
```

## Theme Rules

- Use Tailwind `3.4.17` exactly.
- Compile CSS for production; do not use runtime Tailwind CDN.
- Keep design-token values synchronized with `gx-bank-ui` for registration/login/dashboard consistency.
- Preserve Keycloak FreeMarker template compatibility.
- Use accessible forms, labels, validation states, and keyboard navigation.

## Keycloak Rules

- Base image: `quay.io/keycloak/keycloak:26.0.5`.
- Realm/client configuration must be source-controlled.
- Browser clients use Authorization Code Flow with PKCE.
- Registration rejects duplicate email.
- No actual passwords or private keys in realm JSON or Git.
- Use startup import/reconciliation explicitly approved by the architecture.

## Docker Rules

- Use a root Dockerfile.
- Copy only theme/realm assets required by the custom image.
- Use exact reproducible tags.
- Define health checks and non-root runtime where practical.
- Leave Compose topology to `gx-infra`.

## Testing

- Theme build and Tailwind compilation.
- Realm JSON syntax and import validation.
- Registration and duplicate-email behavior.
- Login/logout and PKCE authorization flow.
- MySQL persistence and restart behavior.
- Keycloak health and registration/login browser routes.
