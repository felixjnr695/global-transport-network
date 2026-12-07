import { describe, expect, it } from 'vitest';
import {
  collapseWhitespace,
  isValidEmail,
  validateEmail,
  validateMessage,
  validateName,
  validateQuoteMode,
  validateRequired,
  validateTrackingReference,
} from '../../src/lib/validation';

describe('collapseWhitespace', () => {
  it('trims and collapses internal whitespace', () => {
    expect(collapseWhitespace('  hello   world  ')).toBe('hello world');
  });
});

describe('validateRequired', () => {
  it('rejects empty values', () => {
    const result = validateRequired('   ', 'an origin');
    expect(result).toEqual({ ok: false, error: 'Enter an origin.' });
  });

  it('accepts normal text', () => {
    const result = validateRequired(' Rotterdam ', 'an origin');
    expect(result).toEqual({ ok: true, value: 'Rotterdam' });
  });
});

describe('validateName', () => {
  it('rejects short names', () => {
    expect(validateName('A').ok).toBe(false);
  });

  it('accepts a two character name', () => {
    expect(validateName('Li')).toEqual({ ok: true, value: 'Li' });
  });
});

describe('validateEmail', () => {
  it.each(['a@b.co', 'first.last+tag@example.com'])('accepts %s', (email) => {
    expect(validateEmail(email).ok).toBe(true);
  });

  it.each(['', 'plain', 'missing@tld', 'two@@example.com', 'space in@example.com'])(
    'rejects %s',
    (email) => {
      expect(validateEmail(email).ok).toBe(false);
    },
  );

  it('rejects addresses over 254 characters', () => {
    expect(isValidEmail(`${'a'.repeat(250)}@b.co`)).toBe(false);
  });
});

describe('validateTrackingReference', () => {
  it('normalises case and whitespace', () => {
    expect(validateTrackingReference('  gtn-1234 900 ')).toEqual({
      ok: true,
      value: 'GTN-1234 900',
    });
  });

  it('rejects references shorter than four characters', () => {
    expect(validateTrackingReference('abc').ok).toBe(false);
  });

  it('rejects references over forty characters', () => {
    expect(validateTrackingReference('A'.repeat(41)).ok).toBe(false);
  });

  it('rejects disallowed symbols', () => {
    expect(validateTrackingReference('GTN_1234').ok).toBe(false);
    expect(validateTrackingReference('GTN#1234').ok).toBe(false);
  });

  it('rejects references starting or ending with a hyphen', () => {
    expect(validateTrackingReference('-GTN1234').ok).toBe(false);
    expect(validateTrackingReference('GTN1234-').ok).toBe(false);
  });
});

describe('validateMessage', () => {
  it('requires at least ten characters', () => {
    expect(validateMessage('too short').ok).toBe(false);
  });

  it('accepts a detailed message', () => {
    expect(validateMessage('Please help with this shipment.').ok).toBe(true);
  });

  it('rejects messages over 2,000 characters', () => {
    expect(validateMessage('a'.repeat(2001)).ok).toBe(false);
  });
});

describe('validateQuoteMode', () => {
  it('accepts the supported modes', () => {
    for (const mode of ['sea', 'air', 'road', 'not-sure']) {
      expect(validateQuoteMode(mode).ok).toBe(true);
    }
  });

  it('rejects unknown modes', () => {
    expect(validateQuoteMode('teleport').ok).toBe(false);
  });
});
