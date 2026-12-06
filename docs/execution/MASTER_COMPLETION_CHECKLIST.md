# Rudra Health OS — master project completion checklist

This is a human-readable tracking view of the existing canonical 178-screen backlog, 15 workflows and 40 acceptance scenarios. It is **not** evidence of technical completion or owner approval.

**Baseline:** branch `codex/rudra-review-8055f48`, code commit `e554044` on 6 December 2026.
**Canonical sources:** `docs/SCREEN_SPEC_178.md`, `docs/SCREEN_IMPLEMENTATION_MATRIX.csv`, `docs/SCREEN_FUNCTIONAL_EVIDENCE.json`, `docs/execution/MASTER_TASK_REGISTER.json`, `docs/FINAL_DEFECT_REGISTER.md`.
**Baseline statuses:** 151 partially implemented; 27 restricted; 0/178 technically complete; 0/178 Owner/QA accepted.

## Completion rules

- A checked screen requires full applicable frontend/API/database, RBAC, positive/negative, responsive, accessibility and visual-reference evidence. Previously passing functional paths are narrower.
- Clinical, legal, patient-privacy and provider approvals must be authentic. Never mark restricted capabilities finished by bypassing safeguards.
- Only update a checkbox after crosschecking the canonical matrix and recording the precise commit/tests in the task register or an associated acceptance record.
- The generated task register and canonical matrix are authoritative if this checklist falls behind; do not manually overwrite protected acceptance values.
- Continue to the next independently actionable task when an external approval prevents a specific screen from progressing.

## All 178 canonical screens

### 01 · Public Website & Discovery (26)

- [ ] **W001 — Homepage** (`/`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W002 — About Rudra & Metropolis relationship** (`/about`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W003 — Test catalogue** (`/tests`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W004 — Test detail & preparation** (`/tests/[slug]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W005 — Health package catalogue** (`/packages`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W006 — Package detail & comparison** (`/packages/[slug]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W007 — Public booking stepper** (`/book`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W008 — Booking review & confirmation** (`/book/review`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W009 — Online payment checkout** (`/checkout/[order]`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W010 — Booking success & next steps** (`/booking/success/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W011 — Home sample collection service** (`/home-collection`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W012 — Find centres** (`/centres`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W013 — Centre profile & serviceability** (`/centres/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W014 — Order tracking entry** (`/track`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W015 — Report access entry** (`/reports`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W016 — Sign up / patient registration** (`/register`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W017 — Login / OTP / recover access** (`/login`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W018 — Corporate diagnostics landing** (`/corporate`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W019 — Doctors & referrals landing** (`/doctors`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W020 — Partner/franchise enquiry** (`/partner`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W021 — Contact & help centre** (`/contact`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W022 — Frequently asked questions** (`/faq`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W023 — Health education / blog** (`/health-guides`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W024 — Health article detail** (`/health-guides/[slug]`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W025 — Promotions & offers** (`/offers`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **W026 — Privacy, terms, disclosures & accessibility** (`/legal/[page]`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 02 · Patient Account & Family Portal (16)

- [ ] **P001 — Patient home / health overview** (`/account`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P002 — My profile & identity** (`/account/profile`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P003 — Family dashboard** (`/account/family`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P004 — Member 360 & access management** (`/account/family/[id]`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P005 — Order care-journey timeline** (`/account/orders/[id]/journey`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P006 — My bookings & appointments** (`/account/appointments`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P007 — Reschedule / cancel request** (`/account/appointments/[id]/change`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P008 — Orders & sample history** (`/account/orders`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P009 — My medical reports & sharing** (`/account/reports`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P010 — Bills, receipts & payment history** (`/account/billing`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P011 — Addresses & collection preferences** (`/account/addresses`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P012 — Health calendar & reminders** (`/account/calendar`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P013 — Help, complaints & support tickets** (`/account/support`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P014 — Notifications and channel preferences** (`/account/notifications`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P015 — Document vault / health passport** (`/account/health-documents`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **P016 — Comparable health trends** (`/account/health-trends`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 03 · Reception, CRM & Front Desk (18)

- [ ] **R001 — Staff workspace home** (`/staff`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R002 — Patient search & duplicate review** (`/crm/patients`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R003 — Staff Patient 360°** (`/crm/patients/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R004 — Register / update patient** (`/crm/patients/new`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R005 — Family links / dedup / consent** (`/crm/families`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R006 — Full patient activity timeline** (`/crm/patients/[id]/timeline`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R007 — Appointment calendar** (`/staff/appointments`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R008 — Create / edit appointment** (`/staff/appointments/new`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R009 — Create test order / quote** (`/staff/orders/new`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R010 — Order detail & status hub** (`/staff/orders/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R011 — Walk-in tokens and queue** (`/staff/queue`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R012 — Today arrivals / check-in** (`/staff/check-in`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R013 — Leads inbox & capture** (`/crm/leads`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R014 — Lead detail / follow-up** (`/crm/leads/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R015 — Calls / enquiries / callbacks** (`/staff/enquiries`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R016 — Test catalogue lookup (staff)** (`/staff/catalogue`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R017 — Price & offer quotation** (`/staff/quotes`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **R018 — Front desk shift handover** (`/staff/handover`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 04 · Home Collection & Field Staff (15)

- [ ] **F001 — Phlebotomist today dashboard** (`/field/today`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F002 — Assign & schedule collection** (`/ops/collections/dispatch`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F003 — Assigned collection job detail** (`/field/jobs/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F004 — Accept / reject / start job** (`/field/jobs/[id]/start`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F005 — Route and directions** (`/field/route`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F006 — En-route, arrival & ETA updates** (`/field/jobs/[id]/travel`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F007 — Pre-collection checklist** (`/field/jobs/[id]/checklist`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F008 — Sample collection and barcode scan** (`/field/jobs/[id]/collect`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F009 — Collection payment / service charge** (`/field/jobs/[id]/payment`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F010 — Collection complete / patient confirmation** (`/field/jobs/[id]/complete`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F011 — Branch handover preparation** (`/field/handover`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F012 — Collection exception / recollection** (`/field/jobs/[id]/issue`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F013 — Field communications / urgent support** (`/field/support`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F014 — Availability, shift & attendance** (`/field/schedule`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **F015 — Mobile offline work queue** (`/field/offline`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 05 · Branch, Lab Logistics & Reports (17)

- [ ] **L001 — Branch operations overview** (`/branch`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L002 — Samples queue / scan station** (`/branch/samples`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L003 — Branch sample receiving** (`/branch/receive`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L004 — Sample condition & rejection review** (`/branch/quality-check`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L005 — Dispatch planning & batches** (`/branch/dispatch`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L006 — Driver / courier handover** (`/branch/handover`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L007 — In-transit shipment tracking** (`/branch/transit`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L008 — Metropolis reference mapping** (`/integrations/metropolis/links`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L009 — Manual Metropolis status update** (`/integrations/metropolis/status`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L010 — Sample rejection & recollection queue** (`/branch/recollection`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L011 — Partner lab receipt & processing view** (`/branch/lab-progress`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L012 — Metropolis import & validation review** (`/integrations/metropolis/imports`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L013 — Report intake & secure document linking** (`/branch/reports/intake`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L014 — Report availability / delivery workflow** (`/branch/reports/deliver`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L015 — Partial reports, corrections & revocations** (`/branch/reports/exceptions`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L016 — Operational order journey** (`/staff/orders/[id]/journey`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **L017 — Critical results & urgent escalation** (`/branch/critical-alerts`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 06 · Billing & Finance (15)

- [ ] **B001 — Billing overview / work queue** (`/finance/billing`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B002 — Generate / link order bill** (`/finance/orders/[id]/bill`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B003 — Quotes & charge editor** (`/finance/quotes/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B004 — Invoice / receipt viewer** (`/finance/invoices/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B005 — Record payment / payment link** (`/finance/payments/new`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B006 — Payment ledger / allocations** (`/finance/payments`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B007 — Refunds / cancellations / adjustments** (`/finance/refunds`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B008 — Outstanding dues & collections** (`/finance/outstanding`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B009 — Daily cash & UPI close** (`/finance/daily-close`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B010 — Metropolis settlement ledger** (`/finance/metropolis`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B011 — Home collection income ledger** (`/finance/home-fees`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B012 — Corporate & partner invoicing** (`/finance/partner-billing`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B013 — Expense & petty cash** (`/finance/expenses`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B014 — Financial analytics & exports** (`/finance/analytics`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **B015 — Disputes / invoice corrections** (`/finance/disputes`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 07 · Doctor, Corporate & Partner CRM (12)

- [ ] **C001 — Doctor CRM directory** (`/relationships/doctors`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C002 — Doctor onboarding / verification** (`/relationships/doctors/new`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C003 — Doctor 360 & referral relationship** (`/relationships/doctors/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C004 — Doctor visit plan & field log** (`/relationships/doctor-visits`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C005 — Referral source & attribution** (`/relationships/referrals`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C006 — Corporate accounts directory** (`/corporates`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C007 — Corporate lead, quotation & contract** (`/corporates/new`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C008 — Corporate 360 / program dashboard** (`/corporates/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C009 — Corporate camp / employee scheduling** (`/corporates/[id]/camps`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C010 — B2B partner directory & onboarding** (`/partners`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C011 — Partner portal & sample orders** (`/partner/portal`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **C012 — Partnership pipeline / contracts** (`/relationships/pipeline`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 08 · Communications, Support & AI (13)

- [ ] **A001 — Website Rudra AI chat** (`/chat`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A002 — WhatsApp automation configuration** (`/communications/whatsapp`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A003 — AI calling / receptionist configuration** (`/communications/voice`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A004 — Unified inbox** (`/communications/inbox`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A005 — Conversation detail & context** (`/communications/conversations/[id]`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A006 — Customer support ticket queue** (`/support/tickets`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A007 — Ticket detail / resolution** (`/support/tickets/[id]`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A008 — AI knowledge library** (`/ai/knowledge`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A009 — AI conversations review & quality** (`/ai/reviews`) **[EXTERNAL GATE]**. Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A010 — Outbound communications / campaigns** (`/communications/outbound`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A011 — Call history, recordings & dispositions** (`/communications/calls`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A012 — Missed call & failed chat recovery** (`/communications/recovery`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **A013 — Notification templates & delivery audit** (`/communications/notifications`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 09 · Marketing & Social Media (18)

- [ ] **M001 — Marketing home dashboard** (`/marketing`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M002 — Connected channels/account health** (`/marketing/accounts`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M003 — Content studio & drafts** (`/marketing/studio`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M004 — Brand and media asset library** (`/marketing/assets`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M005 — Editorial calendar / campaign schedule** (`/marketing/calendar`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M006 — Content medical/brand approval queue** (`/marketing/approvals`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M007 — Publishing queue & channel results** (`/marketing/publishing`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M008 — Instagram / Facebook content workspace** (`/marketing/meta`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M009 — YouTube / video content workspace** (`/marketing/youtube`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M010 — LinkedIn / corporate campaigns** (`/marketing/linkedin`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M011 — Google Business & reputation** (`/marketing/local`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M012 — Campaign directory and planner** (`/marketing/campaigns`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M013 — Paid advertising oversight** (`/marketing/ads`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M014 — Landing pages & website CMS** (`/marketing/website`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M015 — SEO, search & site performance** (`/marketing/seo`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M016 — Social interactions / reputation inbox** (`/marketing/community`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M017 — Leads attribution & funnel** (`/marketing/attribution`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **M018 — Marketing access, budgets & audit** (`/marketing/governance`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 10 · Operations, Quality & Owner (16)

- [ ] **O001 — Owner command centre** (`/owner`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O002 — Centre manager dashboard** (`/manage`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O003 — Multi-centre directory & settings** (`/manage/centres`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O004 — Service area & capacity manager** (`/manage/capacity`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O005 — Staffing, rostering & work allocation** (`/manage/roster`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O006 — Rudra Action Centre** (`/actions`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O007 — Operational SLA & escalation policies** (`/manage/slas`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O008 — Quality incidents & corrective action** (`/quality/incidents`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O009 — SOP library & staff training** (`/quality/sops`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O010 — Inventory dashboard & stock movements** (`/inventory`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O011 — Procurement & reorder approvals** (`/inventory/purchasing`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O012 — Complaints, service quality & CSAT** (`/quality/service`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O013 — Productivity, route & workforce analysis** (`/analytics/operations`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O014 — Growth and revenue intelligence** (`/analytics/business`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O015 — Audit, compliance & access anomalies** (`/manage/audit`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **O016 — Business continuity & health monitor** (`/manage/health`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

### 11 · Identity, Settings & Platform (12)

- [ ] **S001 — Staff login, MFA & session management** (`/staff/login`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S002 — User and staff directory** (`/admin/users`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S003 — Roles and fine-grained permissions** (`/admin/access`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S004 — Consent and privacy console** (`/admin/privacy`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S005 — System configuration & feature flags** (`/admin/config`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S006 — Metropolis adapter & import configuration** (`/admin/integrations`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S007 — Integration events & failure resolution** (`/admin/integration-events`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S008 — Catalogue price/promotions governance** (`/admin/catalogue`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S009 — Document templates & legal issuers** (`/admin/documents`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S010 — Backups, exports and recovery console** (`/admin/recovery`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S011 — Notifications, integrations & task automation admin** (`/admin/automation`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.
- [ ] **S012 — Change log, release and acceptance dashboard** (`/admin/releases`). Verify remaining required controls, data flow, security, keyboard/responsive behavior and screen-specific acceptance.

## Fifteen end-to-end workflows

- [ ] **WF01 — New walk-in patient → order → report**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF02 — Website booking and home collection**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF03 — Family member booking and report privacy**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF04 — Sample received, rejected and recollected**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF05 — Failed or delayed home visit**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF06 — Manual lab status and eventual API migration**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF07 — Report ingestion, partial results and revised reports**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF08 — Rudra or Metropolis invoice issuance**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF09 — Refund, cancellation and adjustment**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF10 — Doctor referral and follow-up**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF11 — Corporate health camp**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF12 — Inbound web/WhatsApp/AI call → lead → booking**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF13 — Social content → campaign → lead attribution**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF14 — Patient complaint and service recovery**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.
- [ ] **WF15 — Staff/centre/day closing & continuity**. Verify all mandatory steps and restrictions; record passing source/commit/test evidence.

## Forty canonical acceptance scenarios

- [ ] **ACC-001 — Website test search, filter, detail and package variant**. Correct approved catalog/price version with Metropolis mapping.
- [ ] **ACC-002 — Test catalogue update/expiry**. Old booked order retains price snapshot; new price only after approval.
- [ ] **ACC-003 — Lead creation from website, phone and social**. One deduplicated CRM lead and preserved attribution.
- [ ] **ACC-004 — First-time patient registration**. Duplicate check, identity verification, consent, permanent Rudra ID.
- [ ] **ACC-005 — Family member linking**. Separate IDs, adult access consent, revoke works.
- [ ] **ACC-006 — Cross-patient/cross-centre access attempt**. Server denies all unauthorized reads/writes and logs denied attempt.
- [ ] **ACC-007 — Website booking from enquiry to confirmation**. Creates exactly one appointment/order, with payment-independent lifecycle.
- [ ] **ACC-008 — Manual home-visit fee ₹0/75/99/150/custom**. Correct authorized quote, separated fee, explanation and audit.
- [ ] **ACC-009 — Metropolis catalogue price integrity**. No unapproved test markup; active promo eligibility verified.
- [ ] **ACC-010 — Double submit booking/payment**. Idempotent, exactly one business order/payment entry.
- [ ] **ACC-011 — Staff acceptance/en-route/arrival/collection**. Event chronology, staff ID and correct patient-facing projection.
- [ ] **ACC-012 — Field device offline and sync**. No duplicate collection, conflicts reviewed, sensitive cache constrained.
- [ ] **ACC-013 — Sample scan and branch receipt**. Receiver checks identity, custody event correctly attributed.
- [ ] **ACC-014 — Sample rejection and recollection**. Rejection reason recorded, new sample ID and patient-safe update.
- [ ] **ACC-015 — Unauthorized fabricated lab-processing button**. Blocked; verified Metropolis source needed to mark confirmed.
- [ ] **ACC-016 — Manual partner status with evidence**. Clear staff-verified source/time, auditable, not falsely API-confirmed.
- [ ] **ACC-017 — Optional Metropolis import with duplicate rows**. Quarantine/preview/dedupe, no overwrite of authoritative corrections.
- [ ] **ACC-018 — Lab API status arrives after manual verification**. Merge and provenance, no duplicate patient notification.
- [ ] **ACC-019 — Partial report / revised report**. Versioned secure docs, superseded controlled links, notifications.
- [ ] **ACC-020 — Report access by unrelated patient/marketing agent**. Denied and audited.
- [ ] **ACC-021 — Report link via WhatsApp**. Verified recipient, secure expiry/identity verification, consent.
- [ ] **ACC-022 — Both invoice issuing modes**. Legally correct issuer reference, no duplicate tax invoice.
- [ ] **ACC-023 — Refund with insufficient permission**. Approval required, no unapproved fund movement.
- [ ] **ACC-024 — Daily cash close**. UPI/cash/gateway matches or discrepancy case opened.
- [ ] **ACC-025 — Corporate program employee privacy**. Employer sees scoped operational aggregate, not unrelated personal reports.
- [ ] **ACC-026 — Marketing member with draft-only scope**. Can draft, cannot publish/spend/export beyond permission.
- [ ] **ACC-027 — Publish post after edit to approved draft**. New version must be reapproved; stale approval invalid.
- [ ] **ACC-028 — Ads manager requests more than ceiling**. Owner authorization required, event audited.
- [ ] **ACC-029 — Opted-out patient in outbound AI/WhatsApp campaign**. Excluded from send/call; no prohibited contact.
- [ ] **ACC-030 — Web/WhatsApp/voice AI wrong or uncertain query**. Safe fallback and accountable human handoff.
- [ ] **ACC-031 — AI cannot diagnose, interpret critical results or expose private report**. Safety boundary enforced with clinical escalation.
- [ ] **ACC-032 — Failed external API / no Metropolis access**. Rudra booking/CRM/manual workflows remain functional; external status pending.
- [ ] **ACC-033 — Missed job threshold**. Escalation to correct role with time-stamped ownership.
- [ ] **ACC-034 — Staff shift handover and pending cases**. Open jobs remain owned and visible to incoming shift.
- [ ] **ACC-035 — Backup/restore drill**. Verified restoration with access, integrity and event consistency.
- [ ] **ACC-036 — Critical-result protocol**. Qualified clinical escalation, acknowledged evidence, no bot diagnosis.
- [ ] **ACC-037 — Patient-friendly timeline latency**. Actual event updates appropriate projections without manual copying.
- [ ] **ACC-038 — Communications deduplication**. No duplicate SMS/WhatsApp/call for retrying same event.
- [ ] **ACC-039 — Content metadata rights/patient photos**. Publishing requires approved rights and appropriate consent.
- [ ] **ACC-040 — Release gates**. Every screen has UI + API + security + workflow + mobile evidence before Done.

## Cross-cutting engineering and release checklist

- [ ] All required screen actions are connected to authorized, auditable operations; no fake success.
- [ ] Organization/centre/patient/family role boundaries verified.
- [ ] Server-side schema validation, idempotency, transactions, concurrency and audit verified.
- [ ] All independently implementable inventory, procurement, quality/CAPA and training domains complete.
- [ ] Populated synthetic upgrade plus combined database/encrypted-document/legacy-key restore qualified.
- [ ] Authorized report malware scanning qualified; fail-closed restrictions preserved.
- [ ] Approved clinical SOPs and patient identity/consent decisions recorded.
- [ ] Approved issuer/tax/refund/settlement rules recorded.
- [ ] Approved Metropolis and communication/payment provider integrations qualified where available.
- [ ] Full role-based browser regression and manual screen-reader/keyboard/responsive assessment complete.
- [ ] Authentic approved screen images recovered and visual parity documented, or explicit external blocker maintained.
- [ ] Security reviewer disposition of historical secret-scan exclusions recorded.
- [ ] Full CI, dependency and secret scans green at release candidate SHA.
- [ ] Staging smoke, recovery, rollback, observability and performance acceptance complete.
- [ ] Owner/QA approval and production deployment authorization recorded before merge/release.

## Active engineering continuation

W024: add usable share functionality and display honest missing-clinical-review provenance; do **not** invent a review date or lift the noindex/clinical gate. Code commit `e554044` has been pushed; tests and The scoped share control passed Chromium and unit verification in CI run 47666207156; W024 remains incomplete pending authoritative clinical review date, clinical approval, broader accessibility, design parity and Owner/QA.

After W024 CI, tackle the next independent high-impact backlog item, beginning with O010 inventory persistence and authorization reconciliation, then O011 procurement, O008 CAPA and O009 SOP/training. Inspect existing code first to avoid redundant work.

Owner/QA acceptance stays separate. A green build, functional-path evidence or checked engineering subtask does not imply product or screen completion.
