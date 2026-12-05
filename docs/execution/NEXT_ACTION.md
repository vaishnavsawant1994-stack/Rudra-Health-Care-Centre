# Next executable task

## Task

**Public website functional acceptance reconciliation (W001–W026).**

## Objective

Use the canonical screen specification, implementation matrix and existing evidence ledger to identify which permitted public controls still lack evidence. Reuse prior catalogue, centre, enquiry and booking evidence. Exercise only uncovered controls and fix confirmed defects in connected groups.

## Required verification

- Public navigation and links, including homepage/About, booking/review/acknowledgement, home-collection information, centre directory/details, and corporate/doctor/partner/contact/FAQ pages.
- Form validation, persistence and truthful status language where applicable.
- Keyboard operation, focus visibility, accessible names/errors and desktop/tablet/mobile overflow for changed or not-yet-covered paths.
- Approved design comparison only where genuine approved references are available; otherwise leave it pending.
- Preserve payment, patient identity, report access, clinical-content and provider restrictions.

## Completion rule

Record functional verification, technical completion, accessibility/responsive evidence, visual parity and Owner/QA approval independently. Do not promote any screen unless all applicable technical criteria have evidence. Do not change protected Owner/QA fields.

## Execution constraints

- Use synthetic data and isolated test infrastructure only.
- Never point browser tests at the persistent development database.
- Do not activate external providers, issue real invoices, collect payments or release reports.
- Run focused checks for code changes and full CI at a meaningful integration checkpoint.
- Keep PR #11 draft; push only reviewed, secret-safe changes to the existing review branch.
