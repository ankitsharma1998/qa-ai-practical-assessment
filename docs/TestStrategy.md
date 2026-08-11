# Test Strategy

## Test Approach
- **Framework:** Playwright (TypeScript) with Prism/POM pattern
- **Execution:** Sequential (avoid state conflicts between tests)
- **Environment:** Public test server (https://practicesoftwaretesting.com)
- **Browser:** Chromium (headless for CI, headed for debugging)

## Test Tiers

### Smoke Tests (@smoke)
Critical path tests that confirm the application is functional:
- UI: Registration, Login, Full checkout flow
- API: Register user, Login + token, Create cart + add product, Generate invoice

### Regression Tests (@regression)
Comprehensive coverage including negative/edge cases:
- UI: Duplicate registration, Invalid login, Cart quantity update, Remove cart item, View invoice
- API: Invalid credentials, Invalid quantity, Empty cart invoice, Product list retrieval

## Test Data Strategy
- Dynamic data generation using timestamps for uniqueness
- Default user (`customer@practicesoftwaretesting.com` / `welcome01`) for login-dependent tests
- API payloads defined in centralized test-data module
- No hardcoded IDs — fetch dynamically from API responses

## Execution Plan
| Phase | Tests | Command |
|-------|-------|---------|
| Quick Validation | Smoke only | `npm run test:smoke` |
| Full Suite | All tests | `npm run test` |
| UI Only | UI specs | `npm run test:ui` |
| API Only | API specs | `npm run test:api` |

## Reporting
- Playwright HTML Reporter (auto-generated)
- Screenshots on failure
- Trace files on first retry
- Execution evidence in `execution-evidence/` folder

## CI/CD Integration
- GitHub Actions workflow (`.github/workflows/playwright.yml`)
- Runs on push and pull requests
- Uploads HTML report as artifact
