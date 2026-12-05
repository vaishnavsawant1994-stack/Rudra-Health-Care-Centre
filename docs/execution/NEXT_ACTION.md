# Next executable task

## Task

**Public website functional acceptance reconciliation (W001–W026).**

## Latest completed checkpoint

- Newer checkpoint: commit `69fa3505bbc8685140c75aac207c72ad89b32256`; push run [47537659371](https://github.com/vaishnavsawant1994-stack/Rudra-Health-Care-Centre/actions/runs/47537659371) and PR run [47537663294](https://github.com/vaishnavsawant1994-stack/Rudra-Health-Care-Centre/actions/runs/47537663294) passed all four jobs.
- Full suite passed 1,039/1,039 across 261 files; Playwright passed 23/23. Lint, typecheck, build, inventory, migration rehearsal, dependency audits and full-history secret scan passed.
- W010 valid/malformed receipts and W014-W017 restricted states were checked at all six viewports. No protected patient API was called; restricted pages remained disabled.

- Commit `6da3948498db456790071b9178afddb8acf54fb8`; push run [47500949323](https://github.com/vaishnavsawant1994-stack/Rudra-Health-Care-Centre/actions/runs/47500949323) and PR run [47500944433](https://github.com/vaishnavsawant1994-stack/Rudra-Health-Care-Centre/actions/runs/47500944433) passed all four jobs.
- Full suite: 1,039/1,039 tests across 261 files. Playwright: 22/22. Lint, typecheck, production build, inventory, disposable migration rehearsal, dependency audits and full-history secret scan passed.
- W007/W008 selection and review behavior is checked through the actual UI at 1920, 1366, 1280, 768, 390 and 320px. The test confirms keyboard navigation, retained form data, accurate non-confirmation/payment-unavailable language and no horizontal overflow.
- Existing W010 HTTP 202, privacy-safe receipt, persisted enquiry and staff CRM handoff evidence remains at its previously tested scope; the latest run does not claim those write checks at every viewport.
- No screen was promoted to technical completion or Owner/QA acceptance.

## Next action

Verify remaining W010 receipt states and W014-W017 restricted explanations/redirect denial, then cover other permitted W001-W026 controls still lacking evidence. Do not retest the catalogue, centre, enquiry or booking paths above without a relevant change or regression reason. Approved design references remain unavailable; visual parity is pending.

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
