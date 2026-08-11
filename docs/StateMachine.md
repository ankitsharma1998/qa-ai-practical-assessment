# State Machine — User Purchase Flow

## User States
```
[Anonymous] → [Registered] → [Logged In] → [Shopping] → [Cart Active] → [Checkout] → [Order Placed]
```

## State Transitions

### Authentication States
| Current State | Action | Next State | Validation |
|---------------|--------|------------|------------|
| Anonymous | Register (valid) | Registered | Redirect to login page |
| Anonymous | Register (duplicate email) | Anonymous | Error message shown |
| Registered | Login (valid) | Logged In | Redirect to home/account |
| Registered | Login (invalid) | Registered | Error message shown |
| Logged In | Logout | Anonymous | Session cleared |

### Shopping States
| Current State | Action | Next State | Validation |
|---------------|--------|------------|------------|
| Logged In | Browse products | Shopping | Product list visible |
| Shopping | Add to cart | Cart Active | Cart count incremented |
| Cart Active | Update quantity | Cart Active | Total recalculated |
| Cart Active | Remove item | Cart Active/Empty | Item removed, total updated |
| Cart Active | Proceed to checkout | Checkout | Checkout form shown |

### Checkout States
| Current State | Action | Next State | Validation |
|---------------|--------|------------|------------|
| Checkout | Fill billing + Confirm (1st) | Checkout | Processing... |
| Checkout | Confirm (2nd click) | Order Placed | Invoice generated |
| Order Placed | View invoices | Order Placed | Invoice details visible |

## API State Flow
```
POST /users/register → POST /users/login → token
token + POST /carts → cart_id
cart_id + POST /carts/{id} (add item) → cart with items
cart_id + POST /invoices → invoice_id
```

## Invalid Transitions (Negative Tests)
- Anonymous → Checkout (must login first)
- Empty Cart → Generate Invoice (must have items)
- Invalid Token → Any authenticated endpoint (401)
- Duplicate email → Register again (error)
