# Toolshop QA Automation — AI-Assisted Test Suite

**Author:** Ankit Sharma  
**Assessment:** QA AI Practical Assessment  
**Period:** 30 July 2026 – 12 August 2026  
**Primary AI Tool:** [Cursor AI](https://cursor.com)

---

## Overview

This repository is my submission for the QA AI Practical Assessment. I designed and built an end-to-end test automation suite for the [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/) — covering registration, login, product browsing, cart management, Cash on Delivery checkout, and invoice verification across both UI and API layers.

The work demonstrates how I combine **manual test design**, **Playwright automation**, and **AI-assisted development** (via Cursor rules, skills, and chat) while keeping human review at every step. All test cases, page objects, API clients, and documentation in this repo were validated by me against the live application and official API docs before being committed.

For a detailed write-up of my AI workflow and validation process, see [`project-info.md`](project-info.md).

---

## What I Built

| Area | Deliverable |
|------|-------------|
| Manual testing | 16+ test cases in `FunctionalTestCase/` (UI smoke, regression, API) |
| UI automation | 4 Playwright spec files with Page Object Model |
| API automation | 3 Playwright API spec files with dedicated API clients |
| Test design docs | Requirement analysis, risk analysis, strategy, traceability matrix in `docs/` |
| AI traceability | Prompt history and workflow notes in `ai-prompts/` |
| CI pipeline | GitHub Actions workflow running smoke + full suite |
| Execution proof | Reports and summary in `execution-evidence/` |

**Last run:** 16 tests, 16 passed, 0 failed (see [`execution-evidence/TestExecutionSummary.md`](execution-evidence/TestExecutionSummary.md)).

---

## My Approach & Design Decisions

These choices reflect how I structured the project — not a boilerplate template:

1. **Prism/POM separation** — UI interactions live in `pages/`, HTTP calls in `api/`, and specs stay thin in `tests/`.
2. **Smoke vs regression tagging** — `@smoke` for fast critical-path feedback; `@regression` for negative and edge cases.
3. **Dynamic test data** — Timestamp-based emails (`testuser_<timestamp>@test.com`) to avoid registration conflicts on the shared public server.
4. **Application-specific handling** — Invoice generation requires pressing Confirm twice; I documented and automated this after manual exploration (AI initially missed it).
5. **No hardcoded IDs** — Cart and product IDs are fetched from API responses at runtime.
6. **Cursor rules + skills** — Persistent `.cursor/rules/` and `.cursor/skills/` keep AI-generated code aligned with my conventions across sessions.
7. **Human-in-the-loop validation** — Every AI output was reviewed, executed manually where needed, and refined before commit.

---

## Tech Stack

- **Framework:** Playwright + TypeScript
- **Pattern:** Prism (Page Object Model + API layer)
- **Browser:** Chromium
- **Reporting:** Playwright HTML Reporter
- **CI:** GitHub Actions

**Application Under Test:** https://practicesoftwaretesting.com/  
**API Documentation:** https://api.practicesoftwaretesting.com/api/documentation

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & run

```bash
cd PrismStructure
npm install          # also installs Chromium via postinstall
npm test             # run full suite
```

### Useful commands

| Command | Description |
|---------|-------------|
| `npm run test:smoke` | Critical path only (`@smoke`) |
| `npm run test:regression` | Edge/negative cases (`@regression`) |
| `npm run test:ui` | UI specs in `tests/ui/` |
| `npm run test:api` | API specs in `tests/api/` |
| `npm run report` | Open HTML report |

Run with an explicit reporter:

```bash
npx playwright test --reporter=html
npx playwright show-report
```

---

## Test Coverage

### Smoke (`@smoke`)

- User registration
- User login
- Product search & add to cart
- Checkout with Cash on Delivery
- API: register, login/token, cart + product, invoice

### Regression (`@regression`)

- Duplicate registration
- Invalid login credentials
- Update cart quantity
- Remove cart item
- Invoice verification (UI)
- API: invalid auth, invalid quantity, empty-cart invoice, product list

---

## Test Data

- **Default user** (login-dependent flows): `customer@practicesoftwaretesting.com` / `welcome01`
- **New users:** `testuser_<timestamp>@test.com` (generated at runtime)
- **Static fixtures:** `PrismStructure/test-data/users.json`
- **Dynamic helpers:** `PrismStructure/tests/test-data/test-data.ts`

---

## Project Structure

```
qa-ai-practical-assessment/
├── README.md                          # This file
├── project-info.md                    # AI workflow & validation details
├── docs/                              # Test design documentation
├── FunctionalTestCase/                # Manual test cases (CSV)
├── PrismStructure/                    # Playwright automation
│   ├── pages/                         # UI page objects
│   ├── api/                           # API client classes
│   ├── tests/ui/                      # UI spec files
│   ├── tests/api/                     # API spec files
│   ├── test-data/                     # Shared test data
│   ├── utils/                         # Helpers
│   └── playwright.config.ts
├── ai-prompts/                        # AI prompt history (traceability)
├── execution-evidence/                # Run results & artifacts
├── .cursor/rules/                     # Cursor project rules
├── .cursor/skills/                    # Custom test-generation skill
└── .github/workflows/playwright.yml   # CI pipeline
```

---

## Reports & Evidence

| Output | Location |
|--------|----------|
| HTML report | `PrismStructure/reports/html-report/` |
| Default Playwright report | `PrismStructure/playwright-report/` |
| Failure screenshots | `PrismStructure/reports/screenshots/` |
| Execution summary | `execution-evidence/TestExecutionSummary.md` |

---

## How I Used Cursor AI

Three layers worked together throughout the project:

| Layer | Purpose |
|-------|---------|
| **Rules** (`.cursor/rules/project-rules.md`) | Standing context: app URL, POM conventions, tagging, known behaviors |
| **Skills** (`.cursor/skills/test-generation.md`) | Structured test generation matching my Prism layout |
| **Chat** | Iterative work: planning, debugging, selector fixes, documentation |

Full prompt history is preserved in `ai-prompts/` for audit and knowledge transfer.

---

## Documentation Index

- **Manual tests:** `FunctionalTestCase/*.csv`
- **Test strategy & traceability:** `docs/`
- **AI workflow deep-dive:** `project-info.md`
- **Prompt archive:** `ai-prompts/`

---

## Lessons Learned

- AI accelerated requirement analysis and initial test scaffolding significantly.
- Manual validation remained essential — especially for app-specific behavior like the double-confirm invoice step.
- Iterative, focused prompts produced better automation than single large requests.
- Reusable page objects and API helpers made maintenance straightforward as selectors evolved.

---

## License & Attribution

This project was created independently by **Ankit Sharma** as part of a QA practical assessment. The [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/) application is used as the system under test and is not affiliated with this submission.
