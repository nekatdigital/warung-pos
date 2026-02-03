/**
 * Validation Utilities
 * Provides input validation and error handling
 */

export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Validate product input
 */
export function validateProduct(data: unknown): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data || typeof data !== 'object') {
    return [{ field: 'data', message: 'Input must be a non-null object' }];
  }

  const d = data as Record<string, unknown>;

  if (!d.name || typeof d.name !== 'string' || d.name.trim() === '') {
    errors.push({ field: 'name', message: 'Product name is required' });
  }

  if (typeof d.price !== 'number' || d.price <= 0) {
    errors.push({ field: 'price', message: 'Price must be greater than 0' });
  }

  if (!d.product_type || typeof d.product_type !== 'string' || !['OWN_PRODUCTION', 'RESELL', 'CONSIGNMENT'].includes(d.product_type)) {
    errors.push({ field: 'product_type', message: 'Invalid product type' });
  }

  if (d.product_type === 'CONSIGNMENT' && !d.vendor_id) {
    errors.push({ field: 'vendor_id', message: 'Vendor is required for consignment products' });
  }

  return errors;
}

/**
 * Validate category input
 */
export function validateCategory(data: unknown): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data || typeof data !== 'object') {
    return [{ field: 'data', message: 'Input must be a non-null object' }];
  }

  const d = data as Record<string, unknown>;

  if (!d.name || typeof d.name !== 'string' || d.name.trim() === '') {
    errors.push({ field: 'name', message: 'Category name is required' });
  }

  return errors;
}

/**
 * Validate vendor input
 */
export function validateVendor(data: unknown): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data || typeof data !== 'object') {
    return [{ field: 'data', message: 'Input must be a non-null object' }];
  }

  const d = data as Record<string, unknown>;

  if (!d.name || typeof d.name !== 'string' || d.name.trim() === '') {
    errors.push({ field: 'name', message: 'Vendor name is required' });
  }

  if (d.phone && typeof d.phone === 'string' && !/^[0-9+\-\s()]*$/.test(d.phone)) {
    errors.push({ field: 'phone', message: 'Invalid phone number format' });
  }

  return errors;
}

/**
 * Validate payment input
 */
export function validatePayment(
  cashReceived: number,
  totalAmount: number
): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!Number.isFinite(cashReceived) || cashReceived < 0) {
    errors.push({ field: 'cashReceived', message: 'Invalid amount entered' });
  }

  if (cashReceived < totalAmount) {
    errors.push({
      field: 'cashReceived',
      message: `Insufficient payment. Need Rp ${(totalAmount - cashReceived).toLocaleString('id-ID')} more`,
    });
  }

  return errors;
}

/**
 * Validate order data
 */
export function validateOrder(data: unknown): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data || typeof data !== 'object') {
    return [{ field: 'data', message: 'Input must be a non-null object' }];
  }

  const d = data as Record<string, unknown>;

  if (!d.total_amount || typeof d.total_amount !== 'number' || d.total_amount <= 0) {
    errors.push({ field: 'total_amount', message: 'Order total must be greater than 0' });
  }

  if (!Array.isArray(d.items) || d.items.length === 0) {
    errors.push({ field: 'items', message: 'Order must contain at least one item' });
  }

  if (d.cash_received && typeof d.cash_received !== 'number') {
    errors.push({ field: 'cash_received', message: 'Invalid cash amount' });
  }

  return errors;
}

/**
 * Format validation errors for display
 */
export function formatValidationErrors(errors: ValidationError[]): string {
  return errors.map((e) => `${e.field}: ${e.message}`).join('\n');
}

/**
 * Check if there are any validation errors
 */
export function hasValidationErrors(errors: ValidationError[]): boolean {
  return errors.length > 0;
}

/**
 * Get first error message for a specific field
 */
export function getFieldError(errors: ValidationError[], field: string): string | undefined {
  return errors.find((e) => e.field === field)?.message;
}

/**
 * Safe number parsing
 */
export function parseNumber(value: unknown, defaultValue: number = 0): number {
  const num = Number(value);
  return Number.isFinite(num) ? num : defaultValue;
}

/**
 * Safe string parsing
 */
export function parseString(value: unknown, defaultValue: string = ''): string {
  return typeof value === 'string' ? value.trim() : defaultValue;
}

/**
 * Sanitize user input (prevent XSS)
 */
export function sanitizeInput(input: string): string {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}
