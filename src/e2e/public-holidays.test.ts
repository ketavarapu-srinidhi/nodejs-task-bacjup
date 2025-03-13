import request from 'supertest';

const API_BASE_URL = 'https://date.nager.at/api/v3';

describe('E2E Tests for Nager.Date API', () => {
  jest.setTimeout(15000); 

  it('should fetch public holidays for a specific country and year', async () => {
    const countryCode = 'US'; 
    const year = new Date().getFullYear();
    
    const response = await request(API_BASE_URL)
      .get(`/PublicHolidays/${year}/${countryCode}`)
      .expect(200); 

    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toHaveProperty('date');
    expect(response.body[0]).toHaveProperty('localName');
  });

  it('should fetch available countries', async () => {
    const response = await request(API_BASE_URL)
      .get('/AvailableCountries')
      .expect(200); 

    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toHaveProperty('countryCode');
    expect(response.body[0]).toHaveProperty('name');
  });
});
