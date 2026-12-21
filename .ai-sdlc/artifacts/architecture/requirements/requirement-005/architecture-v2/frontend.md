# Frontend Architecture

- Requirement ID: requirement-005
- Architecture Version: architecture-v2
- Status: approved
- Contract operations and shared DTOs are defined only in `api-contract-impact.yaml`.

## Admin Experience

Add an IFSC-code management view and a separate add-code form containing the four-letter code, city and state/union-territory. Provide server-side validation feedback, duplicate-code conflicts, loading/empty/error states. Do not create codes inline in account creation.

Replace direct subject-ID account entry with an admin customer list that excludes pending and ADMIN identities. Selecting a customer opens a details view; display appropriate user-facing profile fields but omit internal customer and subject IDs. From the selected customer detail, create an account using a required selector of an existing city code, showing code, city and state.

## Beneficiary and Existing UX

Use the four-character city code in beneficiary add and list views. The backend validates that the beneficiary account number and code identify the same local account; surface a useful field-level error without disclosing another customer's ownership. This is a coordinated breaking contract/client change; do not silently support the previous eleven-character value in the active flow.

Preserve the existing responsive shell, account screens, pending registration/admin role workflows, My Profile, login/registration, navigation and customer-owned data behavior.

## Integration, Security and Testing

Use the generated TypeScript SDK for the cataloged contract version and route business calls only through Spring Cloud Gateway. Preserve browser OIDC Authorization Code Flow with PKCE and existing token handling. Client-side role gating is presentation only; backend/Gateway remain authoritative. Do not display internal identifiers.

Playwright/component tests cover ADMIN versus CUSTOMER, pending-user exclusion, code CRUD and duplicate errors, customer list/details, account creation requiring selected code, beneficiary matching/mismatch, the absence of the old field contract, IDs hidden, keyboard/accessibility, API failure/retry states, responsive layout and regressions for the current hotfix features.
