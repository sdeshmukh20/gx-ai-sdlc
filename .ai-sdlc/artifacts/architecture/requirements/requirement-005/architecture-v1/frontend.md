# Frontend Architecture

- Requirement ID: requirement-005
- Architecture Version: architecture-v1
- Status: draft
- Canonical API contract impacts: `api-contract-impact.yaml`.

## Administrator Experience

- Add an IFSC-management navigation destination to view records and a separate form to add a code, city and state/union-territory. Enforce four uppercase letters for the application code and show server validation and duplicate-conflict messages; never add a code inline during account creation.
- Replace direct entry of a customer subject ID in account creation with a customer list and detail flow. Display username, first name, last name and email where available, with accessible labels and empty-value fallbacks. Do not display customer IDs or subject IDs. Only non-pending customers appear; do not infer eligibility merely from UI visibility.
- From customer details, initiate account creation using a required selection of an existing city code. Display code, city and state in the selector; provide a clear empty-state action back to IFSC management. Preserve other account-creation behavior and handle success, validation, authorization and service errors.

## Customer Experience and Owner-Directed Additional Scope

- Update beneficiary form validation and help text to use the four-letter code everywhere. The backend verifies that the account number and code identify the same local account; show a useful field-level failure without exposing another customer's information. Existing beneficiary lists display the new four-character code; the previous eleven-character format is not retained in the active flow.
- Preserve the merged Pending Requests, role-assignment, My Profile, login/registration, account and beneficiary navigation and the stable responsive shell. Do not silently drop hotfix functionality.

## Integration and Security

Use the generated contract SDK and Gateway for business APIs; do not hardcode a shadow list of seed codes or access a backend service directly. Preserve the existing browser OIDC Authorization Code Flow with PKCE and token-handling constraints. UI role gating is not authorization: backend and Gateway enforce all access and customer ownership. An internal identifier may be passed to a selected-user API as necessary, but it must not be displayed as a customer detail.

## Testing

Component and Playwright coverage: admin versus customer/anonymous navigation and server enforcement; customer selection and absence of pending/admin users; IDs not rendered; IFSC list, empty state, four-letter validation, duplicate conflict and city/state fields; Delhi; account creation with required existing code and no inline add; updated beneficiary matching and mismatch errors; accessible focus/error states; responsive layout; My Profile, Pending Requests, login and account regressions; loading, unavailable and retry handling. Test generated SDK interoperability against the approved contract artifact.
