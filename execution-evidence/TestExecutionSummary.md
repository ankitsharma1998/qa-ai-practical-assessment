# Test Execution Summary

## Execution Details

| Field | Value |
|-------|-------|
| Date | 05/08/2026 |
| Environment | https://practicesoftwaretesting.com |
| Browser | Chromium (Playwright) |
| Mode | Headless |
| Total Tests | 16 |
| Passed | 16 |
| Failed | 0 |
| Skipped | 0 |

## Smoke Test Results

| TC_ID | Title | Status | Duration |
|-------|-------|--------|----------|
| TC-UI-01 | Successful user registration | Passed | ~5s |
| TC-UI-03 | Successful login | Passed | ~3s |
| TC-UI-05 | Full checkout with COD | Passed | ~15s |
| TC-API-01 | Register new user via API | Passed | ~1s |
| TC-API-02 | Login and get bearer token | Passed | ~1s |
| TC-API-04 | Create cart and add product | Passed | ~2s |
| TC-API-06 | Generate invoice via API | Passed | ~3s |

## Regression Test Results

| TC_ID | Title | Status | Duration |
|-------|-------|--------|----------|
| TC-UI-02 | Registration with existing email | Passed | ~4s |
| TC-UI-04 | Login with invalid password | Passed | ~3s |
| TC-UI-06 | Update product quantity in cart | Passed | ~8s |
| TC-UI-07 | View generated invoice | Passed | ~5s |
| TC-UI-08 | Remove item from cart | Passed | ~7s |
| TC-API-03 | Login with invalid credentials | Passed | ~1s |
| TC-API-05 | Add product with invalid quantity | Passed | ~2s |
| TC-API-07 | Generate invoice with empty cart | Passed | ~2s |
| TC-API-08 | Retrieve product list | Passed | ~1s |

## Notes
- All tests executed successfully against the live public test server
- Double-confirm for invoice generation handled with 1-second wait between clicks
- Unique timestamps used for user registration to avoid data conflicts
- HTML report available in `PrismStructure/reports/html-report/`
- Screenshots captured on failure (none in this run)
