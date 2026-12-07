export type ValidationResult = { ok: true; value: string } | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TRACKING_PATTERN = /^[A-Za-z0-9](?:[A-Za-z0-9 -]{2,38}[A-Za-z0-9])$/;

export function collapseWhitespace(input: string): string {
  return input.trim().replace(/\s+/g, ' ');
}

export function validateRequired(input: string, label: string): ValidationResult {
  const value = collapseWhitespace(input);
  if (!value) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (value.length > 200) {
    return { ok: false, error: `${label} is too long.` };
  }
  return { ok: true, value };
}

export function validateName(input: string): ValidationResult {
  const required = validateRequired(input, 'your name');
  if (!required.ok) return required;
  if (required.value.length < 2) {
    return { ok: false, error: 'Your name must be at least 2 characters.' };
  }
  return required;
}

export function validateEmail(input: string): ValidationResult {
  const value = collapseWhitespace(input);
  if (!value) {
    return { ok: false, error: 'Enter your email address.' };
  }
  if (value.length > 254 || !EMAIL_PATTERN.test(value)) {
    return { ok: false, error: 'Enter a valid email address.' };
  }
  return { ok: true, value };
}

export function validateTrackingReference(input: string): ValidationResult {
  const value = collapseWhitespace(input).toUpperCase();
  if (!value) {
    return { ok: false, error: 'Enter your tracking reference.' };
  }
  if (value.length < 4 || value.length > 40) {
    return { ok: false, error: 'A tracking reference must be between 4 and 40 characters.' };
  }
  if (!TRACKING_PATTERN.test(value)) {
    return {
      ok: false,
      error: 'Use letters, numbers, spaces or hyphens; start and end with a letter or number.',
    };
  }
  return { ok: true, value };
}

export function validateMessage(input: string, label = 'message'): ValidationResult {
  const value = input.trim();
  if (!value) {
    return { ok: false, error: `Enter your ${label}.` };
  }
  if (value.length < 10) {
    return { ok: false, error: 'Add a little more detail.' };
  }
  if (value.length > 2000) {
    return { ok: false, error: `Keep your ${label} under 2,000 characters.` };
  }
  return { ok: true, value };
}

export const QUOTE_MODES = ['sea', 'air', 'road', 'not-sure'] as const;

export function validateQuoteMode(input: string): ValidationResult {
  if (!QUOTE_MODES.includes(input as (typeof QUOTE_MODES)[number])) {
    return { ok: false, error: 'Choose a transport mode.' };
  }
  return { ok: true, value: input };
}

export function isValidEmail(input: string): boolean {
  return validateEmail(input).ok;
}
