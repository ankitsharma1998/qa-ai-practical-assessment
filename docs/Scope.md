# Test Scope

## In Scope

### UI Testing
- User registration (positive + negative)
- User login/logout (positive + negative)
- Product browsing and selection
- Cart management (add, update quantity, remove)
- Checkout flow with Cash on Delivery
- Invoice generation (double confirm)
- Invoice viewing under My Invoices

### API Testing
- User registration endpoint
- User login and token generation
- Product listing
- Cart creation and item management
- Invoice generation

### Browsers
- Chromium (primary, via Playwright)

## Out of Scope
- Payment gateway integration (only COD available)
- Admin panel testing
- Multi-browser testing (Safari, Firefox)
- Performance/load testing
- Security penetration testing
- Mobile responsive testing
- Accessibility testing (WCAG compliance)
- Email verification flows
- Password reset functionality
- Product search and filtering (beyond basic browse)

## Constraints
- Public shared test server (data may be affected by other users)
- No database access for direct validation
- Server resets periodically (test data not persistent)
- Rate limiting may affect API tests
- 5-8 test cases maximum per type (UI/API) as per assignment requirement
