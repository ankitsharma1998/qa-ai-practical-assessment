# Project Info — QA AI Practical Assessment

**Candidate:** Ankit Sharma  
**Primary AI Tool:** Cursor AI  
**Application Under Test:** [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/) — checkout and end-to-end application flow  
**Assessment Period:** 29 July 2026 – 12 August 2026

---

## What I Built

I delivered a Playwright + TypeScript automation suite for the Toolshop e-commerce app, covering the full purchase journey: registration, login, product browsing, cart operations, Cash on Delivery checkout, and invoice verification. The work spans **7 UI specs**, **8 API specs** (16 automated tests total), **32 manual test cases** across four CSV files, and supporting documentation (risk analysis, traceability matrix, test strategy).

My architecture follows a **Prism/POM pattern**: page objects in `PrismStructure/pages/`, API clients in `PrismStructure/api/`, and shared helpers in `utils/`. I chose this layout because it keeps selectors out of test files and makes failures easier to fix when the UI changes.

---

## My QA Approach with Cursor AI

Rather than treating AI as a one-shot code generator, I used Cursor as a **collaborative QA partner** across the full lifecycle — planning, design, automation, debugging, and documentation. Three Cursor features worked together:

### 1. Project Rules (`.cursor/rules/project-rules.md`)

I wrote persistent rules so every Cursor session already knew the Toolshop URL, API base, POM conventions, `@smoke` / `@regression` tagging, and known app quirks (like the double-confirm invoice step). This saved me from re-explaining context in every chat and kept generated code aligned with my structure.

### 2. Custom Skill (`.cursor/skills/test-generation.md`)

I created a test-generation skill that enforces my patterns: `data-test` selectors, timestamp-based emails, Arrange–Act–Assert structure, and correct folder placement (`pages/` vs `tests/`). When I asked Cursor to add a new scenario, the skill nudged output toward my existing conventions instead of inventing a new style.

### 3. Chat for Iteration

Chat handled the messy, iterative work — interpreting failures, refining selectors, and adjusting test logic. Full prompt history is preserved in `ai-prompts/` for traceability.

| Phase | How I used Cursor |
|-------|-------------------|
| Requirements | Mapped AC1/AC2 to testable flows; flagged checkout + invoice as highest risk |
| Test design | Drafted manual cases; I added gaps like empty-cart checkout and duplicate registration |
| Automation | Scaffolded POM classes and API helpers; I refined locators and waits manually |
| Debugging | Resolved parallel-run conflicts, invoice timing, and missing nav selectors |
| Documentation | Drafted README and docs; I edited for accuracy and project-specific detail |

---

## Key Technical Decisions I Made

These choices came from hands-on testing, not from accepting AI output as-is:

| Decision | Why |
|----------|-----|
| `fullyParallel: false`, `workers: 1` | Login state and cart data conflicted when tests ran in parallel on the shared public environment |
| `retries: 1` | The Toolshop server occasionally responds slowly; one retry reduced flaky failures without masking real bugs |
| 90s test timeout, 60s navigation timeout | Public server latency made shorter defaults unreliable |
| Timestamp emails (`testuser_<ts>@test.com`) | Avoided duplicate-registration failures on a shared test environment |
| India-specific billing data (`IN`, Mumbai, `400001`) | Matched realistic checkout payloads while keeping data clearly fake |
| `data-test` selectors first | More stable than CSS classes; I validated each locator in DevTools |
| Fresh bearer token per API test (`beforeEach`) | Simpler than global setup; avoids token expiry in longer runs |

---

## Where AI Helped — and Where I Stepped In

**AI accelerated:** scaffolding the project structure, drafting manual test cases, generating initial POM/API classes, and suggesting debugging approaches.

**I validated everything manually:**

- Walked through each UI flow in the browser before trusting a generated test
- Compared scenarios against the assignment acceptance criteria
- Fixed selectors AI missed — e.g. `[data-test="nav-sign-in"]` and `[data-test="nav-cart"]` were not in the first AI draft
- Caught the **double-confirm invoice** behavior myself; AI's first checkout script only clicked Confirm once
- Chose a 1-second wait between the two Confirm clicks after `waitForResponse` proved unnecessarily complex
- Removed redundant cases and tightened assertions after reviewing Playwright reports
- Cross-checked API payloads against the [official Toolshop API docs](https://api.practicesoftwaretesting.com/api/documentation)

Only reviewed and corrected outputs went into the final submission.

---

## How I Provided Context to the AI

I gave Cursor focused, relevant input rather than dumping the entire repo:

- Application URL and API documentation endpoint
- Assignment acceptance criteria (AC1, AC2)
- Specific behaviors I discovered manually (double confirm, COD-only checkout path)
- Error logs, stack traces, and failure screenshots when debugging
- The required deliverable structure from the assessment brief

I deliberately **did not** share real credentials, internal URLs, or production secrets — test users and tokens are either from the public demo account or generated at runtime.

---

## Test Strategy at a Glance

**Smoke (critical path, fast feedback):** registration, login, add-to-cart, COD checkout, API auth, cart creation, invoice generation — 7 cases in `SmokeTestCases.csv`.

**Regression (edge and negative):** duplicate registration, invalid login, cart quantity updates, item removal, invoice UI verification, API error paths — 9 cases in `RegressionTestCases.csv`.

**UI vs API split:** UI tests assert what the user sees (nav state, success messages, invoice list). API tests validate backend contracts — token issuance, cart CRUD lifecycle, invoice payload structure — independent of the browser.

---

## Real Debugging Examples

These came from actual test runs, documented in `ai-prompts/automation-and-debugging.md`:

1. **Parallel execution broke login tests** — switched to sequential runs after seeing session bleed between specs.
2. **Invoice test flaked on single Confirm click** — added explicit wait between two Confirm clicks on the checkout page.
3. **Cart page loaded before items rendered** — added `networkidle` wait and a short buffer before asserting cart contents.
4. **Invoice list locator varied** — used a fallback locator chain in `InvoicePage.ts` to handle slightly different DOM structures.

---

## Reusing This Workflow on a Real Project

In a production setting, I would carry forward:

- A **POM + API client** folder structure as a starter template
- **Cursor rules** encoding app URLs, selector conventions, and tagging standards
- A **prompt library** (`ai-prompts/`) for repeatable tasks like test design and failure triage
- **CI integration** — the GitHub Actions workflow in `.github/workflows/playwright.yml` runs smoke then full suite on every push
- **Risk-based prioritization** — invest deepest coverage where business impact and complexity overlap (checkout + invoice for Toolshop)

---

## Lessons Learned

- AI cut planning and scaffolding time significantly, but **application-specific behavior still needs a human tester** — the double-confirm invoice is a good example.
- **Small, focused prompts** outperformed one large "generate everything" request; iterative refinement produced cleaner, more maintainable code.
- Investing early in **reusable page objects and API helpers** paid off when I had to fix selectors — changes stayed localized.
- Keeping prompt history and rules in the repo makes the AI-assisted workflow **auditable and transferable** to teammates.
