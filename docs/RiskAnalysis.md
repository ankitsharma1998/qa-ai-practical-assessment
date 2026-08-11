# Risk Analysis

## High Risk Areas

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Double-confirm button for invoice | Users may miss invoice generation | High | Explicit test case with wait between clicks |
| Token expiry during checkout | Cart/order lost mid-flow | Medium | Fresh token per test, short test execution time |
| Shared test environment data conflicts | Test failures due to stale/conflicting data | Medium | Use unique timestamp-based test data |
| API rate limiting | Tests fail intermittently | Low | Add retries, sequential execution |

## Medium Risk Areas

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Selector changes on UI | UI tests break | Medium | Use data-test attributes (stable) |
| Network latency on public server | Timeout failures | Medium | Generous timeouts (60s test, 15s action) |
| Product availability changes | Cart tests fail | Low | Dynamically fetch first available product |

## Low Risk Areas

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Browser compatibility issues | Limited coverage | Low | Focus on Chromium (primary) |
| Test data cleanup | Leftover data on server | Low | Server resets periodically |

## Risk-Based Test Priority
1. Checkout + Invoice flow (highest business value, highest complexity)
2. Authentication (gate to all other features)
3. Cart operations (prerequisite for checkout)
4. Product browsing (lowest risk, read-only)
