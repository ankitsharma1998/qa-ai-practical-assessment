# Test Data Strategy

## Approach
Dynamic test data generation to avoid conflicts on the shared public test server.

## User Data Generation

### New Users (Registration Tests)
```typescript
{
  email: `testuser_${Date.now()}@test.com`,  // Unique per run
  password: 'Welcome@123',
  first_name: 'Test',
  last_name: 'User',
  dob: '1990-01-01',
  address: '123 Test Street',
  city: 'TestCity',
  state: 'TestState',
  country: 'IN',
  postcode: '400001',
  phone: '9876543210'
}
```

### Existing User (Login/Cart/Checkout Tests)
```
Email: customer@practicesoftwaretesting.com
Password: welcome01
```
This default user always exists and has profile data pre-filled.

## API Payloads

### Invoice Generation
```json
{
  "billing_street": "Test Street 123",
  "billing_city": "Mumbai",
  "billing_state": "Maharashtra",
  "billing_country": "IN",
  "billing_postal_code": "400001",
  "payment_method": "cash-on-delivery",
  "cart_id": "<dynamic - from POST /carts>",
  "payment_details": {}
}
```

## Negative Test Data
| Scenario | Data |
|----------|------|
| Invalid login | `invalid@test.com` / `wrongpassword` |
| Duplicate registration | `customer@practicesoftwaretesting.com` (existing) |
| Invalid cart quantity | `0` or `-1` |
| Empty cart invoice | Cart with no items added |

## Data Lifecycle
1. **Create** — Generate unique data per test run (timestamps)
2. **Use** — Test consumes data within single test execution
3. **Cleanup** — No explicit cleanup needed (server resets, unique data avoids conflicts)

## AI-Assisted Data Generation
- Used AI to generate realistic billing addresses matching country codes
- Used AI to identify required vs optional fields from API documentation
- Validated payload structure against API error responses
