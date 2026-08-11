# Traceability Matrix

## Requirements to Test Cases Mapping

| Requirement | AC | Test Case ID | Type | Tag | Status |
|-------------|-----|--------------|------|-----|--------|
| User Registration (valid) | AC1 | TC-UI-01 | UI | @smoke | Covered |
| User Registration (duplicate) | AC1 | TC-UI-02 | UI | @regression | Covered |
| User Login (valid) | AC1 | TC-UI-03 | UI | @smoke | Covered |
| User Login (invalid) | AC1 | TC-UI-04 | UI | @regression | Covered |
| End-to-End Checkout | AC2 | TC-UI-05 | UI | @smoke | Covered |
| Cart Quantity Update | AC2 | TC-UI-06 | UI | @regression | Covered |
| View Invoice | AC2 | TC-UI-07 | UI | @regression | Covered |
| Remove Cart Item | AC2 | TC-UI-08 | UI | @regression | Covered |
| API User Registration | AC1 | TC-API-01 | API | @smoke | Covered |
| API Login + Token | AC1 | TC-API-02 | API | @smoke | Covered |
| API Invalid Login | AC1 | TC-API-03 | API | @regression | Covered |
| API Cart + Add Product | AC2 | TC-API-04 | API | @smoke | Covered |
| API Invalid Quantity | AC2 | TC-API-05 | API | @regression | Covered |
| API Invoice Generation | AC2 | TC-API-06 | API | @smoke | Covered |
| API Empty Cart Invoice | AC2 | TC-API-07 | API | @regression | Covered |
| API Product List | AC2 | TC-API-08 | API | @regression | Covered |

## Coverage Summary

| Acceptance Criteria | Smoke Tests | Regression Tests | Total |
|---------------------|-------------|------------------|-------|
| AC1 (Registration & Login) | 4 | 4 | 8 |
| AC2 (Purchase Flow) | 4 | 4 | 8 |
| **Total** | **8** | **8** | **16** |

## Coverage by Test Type

| Type | Smoke | Regression | Total |
|------|-------|------------|-------|
| UI | 3 | 5 | 8 |
| API | 4 | 4 | 8 |
| **Total** | **7** | **9** | **16** |
