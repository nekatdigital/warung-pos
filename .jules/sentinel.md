## 2025-05-14 - Trust Nothing: Client-Side Price Tampering
**Vulnerability:** The application trusted the `total_amount` and `change_amount` sent from the client-side UI to the data service layer.
**Learning:** In a POS system, even if local-first, the data service layer should act as a trusted "backend". Trusting client-calculated totals allows for easy data manipulation (e.g., under-reporting sales).
**Prevention:** Always recalculate financial totals and mathematical results (like change amount) in the data service layer from the most granular trusted data (item prices and quantities).
