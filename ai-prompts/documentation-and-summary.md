# AI Prompts — Documentation & Summary (Ankit Sharma)

**Goal:** Produce submission docs that read like my project, not a generic Playwright template.

---

## README.md — draft then heavily edit

**Prompt (8 Aug):**
> Write README.md for my Toolshop Playwright project. Include: install steps, commands for smoke vs regression vs ui vs api, report output path, folder tree for PrismStructure. Author is Ankit Sharma, assessment period July–Aug 2026.

**AI gave me:** Standard Playwright README — `npx playwright test`, generic folder tree, no SUT quirks.

**Sections I rewrote myself:**
- **Author block** and assessment metadata at the top
- **"What I Built"** table pointing to real folders (`FunctionalTestCase/`, `execution-evidence/`)
- **Design decisions** — timestamp emails, double confirm, `workers: 1`
- **Test data** — clarified runtime-generated users vs demo account for negatives
- Removed AI's "Contributing" and "License" boilerplate — not relevant for assessment submission

**Why:** Evaluators compare README against repo contents. Generic AI READMEs mention features this project doesn't have (e.g. parallel sharding, Docker).

---

## project-info.md — structured but personal

**Prompt:**
> Help outline project-info.md for the assessment: how I use Cursor for requirements, test design, automation, debugging, and what I refuse to paste into AI (secrets, prod URLs). Use section headers from the brief.

**AI draft problem:** Every section sounded like "AI helped me be more efficient" — no evidence.

**My additions after editing:**
- Named three Cursor features I actually used: **project rules**, **test-generation skill**, **chat iteration**
- Concrete table of technical decisions (`retries: 1`, 90s timeout, India billing in API payloads)
- "Where AI helped vs where I stepped in" with the nav selector and double-confirm examples
- Explicit line: only reviewed outputs went into final submission

---

## Functional CSV generation

**Prompt:**
> Generate CSV rows for 8 UI + 8 API cases. Columns: TC_ID, Type, Category, Tag, Title, Precondition, Steps, Expected Result, Priority.

**AI over-generated:** 12 UI + 12 API rows with overlapping login scenarios.

**How I trimmed to assignment limits:**
1. Merged redundant "successful login" variants
2. Kept one invoice scenario per layer (UI list view + API POST)
3. Set Priority from `docs/RiskAnalysis.md` — checkout and invoice = Critical/High
4. Saved final files as separate smoke/regression/API CSVs instead of one giant sheet (easier for reviewers)

---

## docs/ folder — AI as first draft only

| File | AI role | My role |
|------|---------|---------|
| `RiskAnalysis.md` | Ranked risks from chat session 1 | Added shared-environment row after parallel-run failures |
| `TestStrategy.md` | Smoke/regression split proposal | Aligned with actual npm scripts and CI workflow |
| `Scope.md` | In/out of scope list | Removed wishlist, payment gateway, admin panel |
| `TraceabilityMatrix.md` | AC mapping | Verified every row against CSV IDs manually |

**Prompt pattern that worked:**
> Draft [doc name] in bullet form, max one page, only facts from this repo — no generic QA theory.

**Prompt pattern that failed:**
> "Write comprehensive enterprise test strategy" — produced 3 pages of filler I had to delete.

---

## What I never asked AI to write

- `execution-evidence/` — those numbers came from real `npm test` runs
- Git commit messages and PR descriptions
- Credentials or tokens (demo user referenced by role, not pasted into prompts)
