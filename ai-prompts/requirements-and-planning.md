# AI Prompts — Requirements & Planning (Ankit Sharma)

**Tool:** Cursor AI | **Session focus:** Understanding Toolshop before writing any tests  
**SUT:** https://practicesoftwaretesting.com/

---

## Session 1 — First look at the assignment (30 Jul)

I pasted the assessment brief into chat and asked Cursor to break down what was actually testable on the public Toolshop instance — not everything in the Swagger docs is exposed in the UI.

**My prompt:**
> I'm working on the QA AI practical assessment. The app is Practice Software Testing Toolshop (https://practicesoftwaretesting.com/). I need to cover registration, login, browsing products, cart ops, checkout with Cash on Delivery, and invoice verification. API docs: https://api.practicesoftwaretesting.com/api/documentation. Before I write test cases, help me list the end-to-end flows and where things are likely to break.

**What Cursor suggested:**
- AC1 path: register → login → session persists
- AC2 path: browse → add to cart → checkout → COD → invoice
- Secondary flows: cart quantity update, item removal, invoice list on profile

**Risks it flagged (I kept these in `docs/RiskAnalysis.md`):**
1. Invoice step is non-standard — might need more than one confirm action
2. Bearer tokens can expire if checkout is slow on the public server
3. Shared environment — other candidates testing the same app can leave stale carts/users
4. Only COD is realistically testable (no card gateway on demo)

**What I changed after manual exploration:**
Cursor didn't know about the **double Confirm** on checkout until I walked the UI myself. I came back with a follow-up prompt and updated the risk list. That discovery shaped my entire checkout automation approach.

---

## Session 2 — Smoke vs regression split (31 Jul)

**My prompt:**
> I want 7 smoke cases and ~9 regression cases for UI. Smoke = happy path only, must finish under 5 minutes total. Regression = negatives and edge cases. Review my draft scope in FunctionalTestCase/SmokeTestCases.csv and tell me what's missing for AC1 and AC2.

**Cursor's gap analysis:**
- Missing explicit invoice verification after purchase (UI side)
- No duplicate-registration negative
- No invalid-login negative
- API auth wasn't in my first smoke draft — it suggested adding token issuance as smoke

**My decisions (not all AI suggestions accepted):**
| Suggestion | Accepted? | Why |
|------------|-----------|-----|
| Invoice UI check | Yes | Core AC2 — easy to miss if you only assert checkout success |
| Wishlist scenarios | No | Not in assignment scope; would bloat regression |
| Empty-cart checkout | Yes | Added manually — AI didn't propose it first |
| Product search/filter | No | Out of scope for this assessment |

---

## Session 3 — Using project rules for context (1 Aug)

Instead of re-pasting URLs every chat, I added `.cursor/rules/project-rules.md` with base URL, API base, POM folder layout, and `@smoke` / `@regression` tagging rules.

**Follow-up prompt:**
> Given my project rules, draft a one-page test strategy: what runs in CI on every push vs nightly, and how UI vs API tests complement each other.

**Outcome:** Cursor produced a reasonable first draft for `docs/TestStrategy.md`. I rewrote the CI section to match my actual GitHub Actions workflow (smoke first, then full suite) and removed generic "nightly cron" language since I only configured push-triggered runs.

---

## Planning takeaway

AI was useful for **structuring** requirements and spotting gaps in my CSV drafts. It did **not** replace clicking through the app — the double-confirm invoice behavior and the correct nav selectors (`nav-sign-in`, `nav-cart`) only showed up after I tested manually and fed errors back into chat.
