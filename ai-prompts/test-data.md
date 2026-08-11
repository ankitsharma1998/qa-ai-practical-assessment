# AI Prompts — Test Data (Ankit Sharma)

**Module:** `PrismStructure/tests/test-data/test-data.ts`  
**Principle:** Unique data per run on a shared public server — no collisions with other testers.

---

## Unique registration emails

**Prompt:**
> The Toolshop demo server is shared. Other people run the same assessment. How should I generate registration emails in Playwright so tests don't fail with "email already exists"?

**Cursor recommendation:**
```ts
const timestamp = Date.now();
email: `testuser_${timestamp}@test.com`
```
Centralize in `generateUser()` factory inside `test-data.ts`.

**What I validated:**
- `@test.com` is accepted — no real mailbox needed
- Format check only; no domain blocklist on demo API
- Works in both UI registration spec and API `auth.spec.ts`

**Variation I added:** In `auth.spec.ts`, I sometimes append extra entropy (`testuser_${timestamp}_${pwd.length}@test.com`) when running multiple register tests in one describe block during local debugging.

---

## Billing payload — India-specific on purpose

**Prompt:**
> POST /invoices needs billing fields and cart_id. Generate a valid Cash on Delivery payload for the Toolshop API.

**AI sample:**
```json
{
  "billing_street": "Test Street 123",
  "billing_city": "Mumbai",
  "billing_state": "Maharashtra",
  "billing_country": "IN",
  "billing_postal_code": "400001",
  "payment_method": "cash-on-delivery",
  "cart_id": "<from POST /carts>",
  "payment_details": {}
}
```

**Why I kept Mumbai / IN / 400001 instead of generic US data:**
- Assignment examples used international formats — I wanted data that looked realistic but obviously fake
- Confirmed 2-letter ISO country code (`IN`, not `India`)
- `payment_method` must be exactly `cash-on-delivery` (lowercase, hyphenated) — AI once suggested `COD` which the API rejected

**cart_id rule:** Never hardcode. Flow is always `POST /carts` → read `id` from JSON → pass to invoice body.

---

## Negative and edge-case data

**Prompt:**
> Negative test data for Toolshop: invalid login, duplicate registration, bad cart quantity, invoice on empty cart. List values and which TC IDs they map to.

| Scenario | Data | TC reference |
|----------|------|--------------|
| Invalid login | `invalid@test.com` / `wrongpassword` | TC-UI-04, TC-API-03 |
| Duplicate registration | `customer@practicesoftwaretesting.com` (known demo user) | TC-UI-02 |
| Bad quantity | `0` or `-1` on cart add | TC-API-05 |
| Empty cart invoice | Create cart, skip add-product, POST invoice | TC-API-07 |

**Note from manual testing:** Demo user `customer@practicesoftwaretesting.com` survives server resets — reliable for duplicate-registration negatives. I did **not** put that password in prompt history or repo docs; tests use env or fixture pattern.

---

## Data I explicitly did not use

| Approach | Reason |
|----------|--------|
| Fixed email `testuser@test.com` | Fails on second run — collision |
| Random `faker` dependency | Assignment asks minimal deps; `Date.now()` is enough |
| Production-like real addresses | Unnecessary; assessment data must be clearly synthetic |
| Shared global user across all specs | Caused parallel/session issues early — abandoned |

---

## Skill integration

My `.cursor/skills/test-generation.md` skill reminds Cursor to use timestamp emails and the `generateUser()` helper whenever it scaffolds new specs. That reduced back-and-forth when I asked for additional regression cases in late sessions.
