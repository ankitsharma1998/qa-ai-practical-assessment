# AI Prompts — Automation & Debugging (Ankit Sharma)

**Stack:** Playwright + TypeScript | **Pattern:** Prism (POM + API clients under `PrismStructure/`)

This file captures the prompts I used when scaffolding automation and fixing real failures — not theoretical debugging.

---

## Scaffold — Prism folder layout

**Prompt (2 Aug):**
> Scaffold Playwright TypeScript for Toolshop using my Prism layout: `pages/` for POM, `api/` for HTTP clients, `tests/ui/` and `tests/api/` for specs, `utils/` for shared helpers. Base URL https://practicesoftwaretesting.com. Use data-test selectors where possible.

**What landed in the repo:**
- Page objects: Home, Register, Login, Product, Cart, Checkout, Invoice
- `ApiClient` wrapper around Playwright `APIRequestContext`
- `playwright.config.ts` with HTML reporter

**First config mistake (fixed without AI):**
Cursor set `fullyParallel: true`. After 3 flaky login failures in one run, I switched to `fullyParallel: false` and `workers: 1`. Login state and cart data on the public server don't isolate well between parallel workers.

---

## Selectors — AI missed the nav

**Prompt:**
> Toolshop uses data-test attributes. Give me locators for login form, cart proceed buttons, checkout payment method, and finish button.

**Worked out of the box:**
- `[data-test="email"]`, `[data-test="password"]`, `[data-test="login-submit"]`
- `[data-test="proceed-1"]`, `[data-test="proceed-2"]`, `[data-test="proceed-3"]`
- `[data-test="payment-method"]`, `[data-test="finish"]`

**I found manually in DevTools (added to `HomePage.ts`):**
- `[data-test="nav-sign-in"]` — AI's first draft used a generic link text locator that broke when nav layout shifted
- `[data-test="nav-cart"]` — same issue for cart icon navigation

---

## Debug log — invoice double confirm (5 Aug)

**Symptom:** `checkout.spec.ts` passed checkout UI but invoice never appeared; test timed out on invoice page.

**Prompt with stack trace:**
> Checkout on Toolshop needs Confirm clicked twice to generate an invoice. My test clicks once. Playwright times out waiting for invoice list. What's a reliable pattern — double click, waitForResponse, or fixed delay?

**Cursor options:**
1. `page.click('[data-test="finish"]')` twice with no wait — **failed for me** (race on slow server)
2. `waitForResponse` on invoice API between clicks — robust but noisy in POM
3. `waitForTimeout(1000)` between clicks — simple

**What I shipped:** Option 3 in `CheckoutPage.ts`. One second is enough on the public server and keeps the page object readable. I tried `waitForResponse` in a branch and it worked, but the URL pattern was brittle.

---

## Debug log — cart assertions before render (6 Aug)

**Symptom:** Cart spec asserted item name before DOM finished updating.

**Prompt:**
> Cart page sometimes shows empty table for ~500ms after navigation. Should I use waitForLoadState('networkidle') or wait for a specific row locator?

**Resolution:** `waitForLoadState('networkidle')` plus a short buffer before asserting line items. Documented in the spec comment so future me knows it's environment latency, not a product bug.

---

## Debug log — invoice list locator variance (7 Aug)

**Symptom:** Invoice page structure differed slightly between runs (empty vs populated list).

**Prompt:**
> Invoice list on account page — sometimes `table tbody tr`, sometimes a card layout. Suggest a Playwright locator strategy that doesn't break on both.

**Outcome:** Fallback chain in `InvoicePage.ts` — try table rows first, fall back to list items with invoice reference text. AI suggested this pattern; I validated both DOM states in browser.

---

## API token handling

**Prompt:**
> Each API spec needs a fresh bearer token. Global setup vs test.beforeEach — what fits a small suite on a shared demo API?

**Cursor leaned toward global setup for speed.**

**What I chose:** `beforeEach` login in each API describe block. Tokens stay fresh, tests stay isolated, and debugging a single failing spec doesn't require rerunning global auth. Slight runtime cost, acceptable for 16 tests.

---

## Rejected AI suggestions

| Suggestion | Why I rejected |
|------------|----------------|
| Hardcode product ID `1` | Stock and catalog can change on demo server |
| `page.pause()` in CI specs | Debug-only |
| Cypress migration snippet | Assignment and repo are Playwright — no switch |
| Mock API with MSW | Defeats purpose of testing real Toolshop API |
