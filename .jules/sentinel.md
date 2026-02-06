## 2025-05-15 - Price Tampering via Client-Side Totals
**Vulnerability:** The `createOrder` function was trusting the `totalAmount` and `changeAmount` passed from the client, allowing for potential price manipulation.
**Learning:** Even in local-first apps, the data service layer should be treated as a "backend" that validates calculations instead of trusting client-provided aggregates.
**Prevention:** Always recalculate totals and subtotals from trusted individual item data (price and quantity) at the point of persistence.
