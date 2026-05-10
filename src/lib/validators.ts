export const RX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const RX_DIGITS = /^\d+$/;

export function validateEmail(email: string): boolean {
  return RX_EMAIL.test(email);
}

export function validatePhone(cc: string, number: string): boolean {
  // Basic validation: country code + 10+ digits
  if (!cc || !number) return false;
  const digits = number.replace(/\D/g, '');
  return digits.length >= 10;
}

export function validateRequired(value: string): boolean {
  return value?.trim().length > 0;
}

export function validateNumber(value: string): boolean {
  return !isNaN(Number(value)) && value.trim().length > 0;
}

export function validateDate(value: string): boolean {
  const date = new Date(value);
  return date instanceof Date && !isNaN(date.getTime());
}
