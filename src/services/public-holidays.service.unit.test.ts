import axios from 'axios';
import { getListOfPublicHolidays, checkIfTodayIsPublicHoliday, getNextPublicHolidays } from '../services/public-holidays.service';
import { validateInput, shortenPublicHoliday } from '../helpers';
import { PUBLIC_HOLIDAYS_API_URL } from '../config';
import { PublicHoliday } from '../types';

jest.mock('axios');
jest.mock('../helpers', () => ({
  validateInput: jest.fn(),
  shortenPublicHoliday: jest.fn((holiday) => ({ date: holiday.date, name: holiday.name }))
}));

describe('Public Holidays API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('getListOfPublicHolidays should fetch and return shortened public holidays', async () => {
    const mockHolidays: PublicHoliday[] = [
      { date: '2025-01-01', name: 'New Year', localName: 'New Year', countryCode: 'US', fixed: true, global: true, counties: null, launchYear: null, types: ['Public'] }
    ];
    
    (axios.get as jest.Mock).mockResolvedValue({ data: mockHolidays });
    const result = await getListOfPublicHolidays(2025, 'US');
    
    expect(validateInput).toHaveBeenCalledWith({ year: 2025, country: 'US' });
    expect(axios.get).toHaveBeenCalledWith(`${PUBLIC_HOLIDAYS_API_URL}/PublicHolidays/2025/US`);
    expect(result).toEqual([{ date: '2025-01-01', name: 'New Year' }]);
  });

  test('getListOfPublicHolidays should return empty array on error', async () => {
    (axios.get as jest.Mock).mockRejectedValue(new Error('API error'));
    const result = await getListOfPublicHolidays(2025, 'US');
    expect(result).toEqual([]);
  });

  test('checkIfTodayIsPublicHoliday should return true if API responds with 200', async () => {
    (axios.get as jest.Mock).mockResolvedValue({ status: 200 });
    const result = await checkIfTodayIsPublicHoliday('US');
    
    expect(validateInput).toHaveBeenCalledWith({ country: 'US' });
    expect(axios.get).toHaveBeenCalledWith(`${PUBLIC_HOLIDAYS_API_URL}/IsTodayPublicHoliday/US`);
    expect(result).toBe(true);
  });

  test('checkIfTodayIsPublicHoliday should return false on error', async () => {
    (axios.get as jest.Mock).mockRejectedValue(new Error('API error'));
    const result = await checkIfTodayIsPublicHoliday('US');
    expect(result).toBe(false);
  });

  test('getNextPublicHolidays should fetch and return shortened public holidays', async () => {
    const mockHolidays: PublicHoliday[] = [
      { date: '2025-07-04', name: 'Independence Day', localName: 'Independence Day', countryCode: 'US', fixed: true, global: true, counties: null, launchYear: null, types: ['Public'] }
    ];
    
    (axios.get as jest.Mock).mockResolvedValue({ data: mockHolidays });
    const result = await getNextPublicHolidays('US');
    
    expect(validateInput).toHaveBeenCalledWith({ country: 'US' });
    expect(axios.get).toHaveBeenCalledWith(`${PUBLIC_HOLIDAYS_API_URL}/NextPublicHolidays/US`);
    expect(result).toEqual([{ date: '2025-07-04', name: 'Independence Day' }]);
  });

  test('getNextPublicHolidays should return empty array on error', async () => {
    (axios.get as jest.Mock).mockRejectedValue(new Error('API error'));
    const result = await getNextPublicHolidays('US');
    expect(result).toEqual([]);
  });
});
