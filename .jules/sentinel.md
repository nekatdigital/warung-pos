## 2025-03-24 - [Defensive Order Processing]
**Vulnerability:** Client-side price tampering and inconsistent order totals.
**Learning:** In a client-side application (PWA/IndexedDB), the service layer cannot trust calculations performed in the UI components, as these can be bypassed or manipulated.
**Prevention:** Always recalculate totals and derived values (like change amount) in the data service layer from trusted source-of-truth items before persisting to the database.

## 2025-03-24 - [Hardened Data Import]
**Vulnerability:** Application crash (DoS) when importing malformed or malicious JSON backup files.
**Learning:** The `importData` function was destructuring properties from `any` without null checks or array verification, leading to unhandled TypeErrors.
**Prevention:** Use `unknown` for external data inputs, validate the object existence, and use `Array.isArray()` checks before performing bulk database operations.
