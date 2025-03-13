import { validateInput, shortenPublicHoliday } from './helpers';
import { SUPPORTED_COUNTRIES } from './config';
import { PublicHoliday } from './types';

describe('validateInput', () => {
  test('should pass for supported country and current year', () => {
    const currentYear = new Date().getFullYear();
    const validCountry = SUPPORTED_COUNTRIES[0];
    expect(() => validateInput({ year: currentYear, country: validCountry })).not.toThrow();
  });

  test('should throw error for unsupported country', () => {
    expect(() => validateInput({ country: 'ZZ' })).toThrow('Country provided is not supported, received: ZZ');
  });

  test('should throw error for non-current year', () => {
    const invalidYear = new Date().getFullYear() - 1;
    expect(() => validateInput({ year: invalidYear })).toThrow(`Year provided not the current, received: ${invalidYear}`);
  });
});

describe('shortenPublicHoliday', () => {
  test('should return only name, localName, and date', () => {
    const holiday: PublicHoliday = {
      date: '2025-01-01',
      name: 'New Year',
      localName: 'New Year',
      countryCode: 'US',
      fixed: true,
      global: true,
      counties: null,
      launchYear: null,
      types: ['Public']
    };

    const result = shortenPublicHoliday(holiday);
    expect(result).toEqual({ date: '2025-01-01', name: 'New Year', localName: 'New Year' });
  });
});