## 2025-05-14 - [Price Tampering Protection]
**Vulnerability:** Client-side price tampering.
**Learning:** The application trusted client-provided total and change amounts when creating orders.
**Prevention:** Always recalculate financial totals and change amounts in the service layer from trusted sources (item prices and quantities) before persistence.
