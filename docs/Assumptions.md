# Assumptions

## Environment Assumptions
1. The public test server (https://practicesoftwaretesting.com) is available and stable during test execution
2. The API (https://api.practicesoftwaretesting.com) is the backend for the UI application
3. Default user `customer@practicesoftwaretesting.com` / `welcome01` is always available
4. Server data resets periodically but default accounts persist
5. No rate limiting will block test execution at normal test speeds

## Application Assumptions
1. The "Confirm" button must be clicked twice to generate an invoice (as documented)
2. Cash on Delivery is the only payment method available for testing
3. Products are always in stock (no inventory limits)
4. Registration requires all fields (no optional fields)
5. Email format validation is present but domain validation is not strict (accepts @test.com)

## Technical Assumptions
1. `data-test` attributes are stable and used as primary selectors
2. API returns standard HTTP status codes (200, 201, 400, 401, 422)
3. Bearer token is required for authenticated endpoints
4. Cart ID is returned from POST /carts response
5. Product IDs can be obtained from GET /products response

## Test Execution Assumptions
1. Tests run sequentially to avoid state conflicts
2. Each test is independent (setUp creates required state)
3. Node.js 18+ is available in the execution environment
4. Chromium browser is installed via Playwright
5. Network connectivity to the public test server is stable
