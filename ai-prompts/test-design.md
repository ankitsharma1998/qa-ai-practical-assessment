# AI Prompts — Test Design (Ankit Sharma)

**Tool:** Cursor AI + custom skill `.cursor/skills/test-generation.md`  
**Output artifacts:** `FunctionalTestCase/*.csv`, `docs/TraceabilityMatrix.md`

---

## UI test cases — iterative, not one-shot

I deliberately avoided "generate 50 test cases" prompts. Smaller requests produced cleaner CSV rows I could actually automate.

### Round 1 — Core happy paths

**Prompt:**
> Using my test-generation skill conventions, write 4 UI smoke scenarios for Toolshop: registration, login, add-to-cart, COD checkout. Columns: TC_ID, Type, Category, Tag, Title, Precondition, Steps, Expected Result, Priority. Use @smoke tag.

**AI output:** TC-UI-01 through TC-UI-04 with generic steps like "user sees success message."

**My edits before committing to `SmokeTestCases.csv`:**
- Expected results made assertion-friendly ("URL contains `/account`", "cart badge shows 1")
- Added explicit COD payment selection in checkout steps
- Bumped checkout priority to **Critical** after risk review

### Round 2 — Regression negatives

**Prompt:**
> Add 5 @regression UI cases: duplicate email registration, wrong password login, cart quantity change, remove line item, view invoice list after purchase. Match the CSV format in SmokeTestCases.csv.

**Cases I kept:** TC-UI-02 (duplicate reg), TC-UI-04 (invalid login), TC-UI-06 (quantity), TC-UI-07 (invoice list), TC-UI-08 (remove item)

**Cases I dropped from AI draft:**
- "Logout and re-login mid-checkout" — flaky on shared server, low value
- "Apply invalid coupon" — feature not consistently available on demo

### Checkout-specific design note

For TC-UI-05 (full purchase), I wrote steps manually for **two Confirm clicks** because Cursor's first draft assumed a single confirm. That behavior is now in the Preconditions column so anyone reading the CSV understands why automation waits between clicks.

---

## API test cases — chained dependencies

**Prompt:**
> Design 8 API tests against https://api.practicesoftwaretesting.com. Cover register, login, cart create/add, invoice create, product list. Include at least 3 negative cases. Show the dependency order (token before cart, cart before invoice).

**AI suggested chain:**
`POST /users/register` → `POST /users/login` → `POST /carts` → `POST /carts/{id}/product` → `POST /invoices`

**Corrections I made after hitting the live API:**
| AI assumption | Reality |
|---------------|---------|
| Registration returns 200 | Returns **201** |
| Invoice without items might 400 | Behavior varies — I assert on status + message body |
| Static product ID in examples | I fetch first product from `GET /products` at runtime |

Final mapping lives in `FunctionalTestCase/API_TestCases.csv` (8 cases, 16 automated tests when split across spec files).

---

## Traceability back to AC1 / AC2

**Prompt:**
> Map my UI and API TC IDs to AC1 (Registration & Login) and AC2 (End-to-End Purchase). Flag any AC with only positive coverage.

**Result (summarized in `docs/TraceabilityMatrix.md`):**
- **AC1:** TC-UI-01, 02, 03, 04 + TC-API-01, 02, 03 — both positive and negative at UI and API layers
- **AC2:** TC-UI-05, 06, 07, 08 + TC-API-04, 05, 06, 07, 08 — invoice covered on both tiers

**Personal note:** I asked Cursor to verify coverage, but I still walked the matrix row-by-row myself. AI missed that TC-UI-07 (invoice UI) is the only case validating the post-purchase account view — worth highlighting in review.
