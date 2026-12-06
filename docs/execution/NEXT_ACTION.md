# Next executable Rudra Health OS engineering task

**Latest verified code:** `e554044` (W024 sharing and truthful pending review provenance).
**Latest verified tracker commit:** `5302890` (full master completion checklist).
**Verification:** push CI [47666207156](https://github.com/vaishnavsawant1994-stack/Rudra-Health-Care-Centre/actions/runs/47666207156) and PR CI [47666211868](https://github.com/vaishnavsawant1994-stack/Rudra-Health-Care-Centre/actions/runs/47666211868) passed all four jobs, including authenticated Chromium.
**Branch:** `codex/rudra-review-8055f48` (PR #11, draft; no merge or deployment).

## Active next task — O010 inventory stock domain

`src/app/inventory/page.tsx` currently renders `Phase10Restricted`: there is no implemented stock item/batch/expiry/movement ledger. `src/app/inventory/purchasing/page.tsx` (O011) similarly lacks supplier and purchase-order contracts.

1. Inspect the current schema/migrations, role permissions, domain conventions and existing operation tests.
2. Define the approved, minimal centre-scoped inventory domain contract (items, lots, expiry, append-only receive/issue/transfer/adjust movements, reason/evidence, reconciliation) and identify any genuine owner approval required before activating it.
3. Implement independent safe contracts and accessible working UI; preserve existing restrictions until the implemented workflow is qualified.
4. Verify no-negative-stock, idempotent retries, conflicts/concurrent issues, cross-centre denial, audit history, data persistence and responsive keyboard operation in an isolated disposable database with synthetic staff accounts.
5. Run focused tests and full CI, record exact evidence, mark only completed engineering subitems and proceed to O011 procurement, O008 quality/CAPA and O009 SOP/training.

## Important constraints

- Do not use the persistent development or production DB for synthetic testing; do not migrate it without backup, preflight and explicit approval.
- Do not fabricate clinical consent, SOP approval, partner receipt, legal invoice, payment or provider integration.
- Keep all W024 clinical/noindex restrictions. The share control now has scoped browser evidence, but W024 remains technically incomplete and Owner/QA unaccepted.
- Use `MASTER_TASK_REGISTER.json`, `MASTER_COMPLETION_CHECKLIST.md` and the canonical 178-screen matrix; avoid repeating already passing public browser flows unless relevant code changes.
- If the inventory contract needs owner decisions, record the blocker and continue with another independent task.
