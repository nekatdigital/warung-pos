## 2025-05-15 - [Validation robustness]
**Vulnerability:** Runtime crash in validation logic when presented with null/undefined input.
**Learning:** Improving type safety from `any` to `unknown` requires careful handling of null/undefined checks to avoid runtime exceptions. A validation function must be the most robust part of the code.
**Prevention:** Always include early returns after null checks in validation functions before accessing properties of the data.
