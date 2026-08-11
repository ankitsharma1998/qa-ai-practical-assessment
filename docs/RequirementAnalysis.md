# Requirement Analysis

## Application Under Test
Practice Software Testing Toolshop — https://practicesoftwaretesting.com/

## Functional Requirements

### AC1: User Registration & Login
- User should register with valid details (first name, last name, DOB, address, city, state, country, postcode, phone, email, password)
- User should login with registered credentials
- User should verify profile information after login
- System should reject duplicate email registrations
- System should reject invalid credentials

### AC2: End-to-End Purchase Flow
- User should browse products on home page
- User should add items to cart (single/multiple)
- User should update quantity in cart
- User should complete checkout using Cash on Delivery
- User must press Confirm button twice to generate invoice
- User should view generated invoice under My Invoices

### API Requirements
- POST /users/register — Register new user
- POST /users/login — Authenticate and obtain bearer token
- GET /products — Retrieve product catalog
- POST /carts — Create new cart
- POST /carts/{id} — Add item to cart
- GET /carts/{id} — Verify cart contents
- POST /invoices — Generate invoice with billing details

## Non-Functional Requirements
- Application should respond within 5 seconds for page loads
- API responses should complete within 3 seconds
- Application should work on Chromium browser
- Form validations should provide clear error messages
