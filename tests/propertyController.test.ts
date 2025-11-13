import request from 'supertest';
import app from '../src/server';
import propertyService from '../src/services/propertyService';

describe('Property API Endpoints', () => {
  beforeEach(() => {
    propertyService.clearAll();
  });

  describe('POST /properties', () => {
    it('should create a new property with valid data', async () => {
      const propertyData = {
        address: '123 Main St, Melbourne, VIC 3000',
        salePrice: 500000,
        description: 'A beautiful house',
      };

      const response = await request(app).post('/properties').send(propertyData).expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.address).toBe('123 Main St, Melbourne, VIC 3000');
      expect(response.body.data.salePrice).toBe(500000);
      expect(response.body.data.description).toBe('A beautiful house');
    });

    it('should return 400 when address is missing', async () => {
      const propertyData = {
        salePrice: 500000,
        description: 'A beautiful house',
      };

      const response = await request(app).post('/properties').send(propertyData).expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toBeDefined();
    });

    it('should return 400 when salePrice is missing', async () => {
      const propertyData = {
        address: '123 Main St, Melbourne, VIC 3000',
        description: 'A beautiful house',
      };

      const response = await request(app).post('/properties').send(propertyData).expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should return 400 when salePrice is negative', async () => {
      const propertyData = {
        address: '123 Main St, Melbourne, VIC 3000',
        salePrice: -1000,
        description: 'A beautiful house',
      };

      const response = await request(app).post('/properties').send(propertyData).expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should return 400 when address is too short', async () => {
      const propertyData = {
        address: '123',
        salePrice: 500000,
        description: 'A beautiful house',
      };

      const response = await request(app).post('/properties').send(propertyData).expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should accept property without description', async () => {
      const propertyData = {
        address: '123 Main St, Melbourne, VIC 3000',
        salePrice: 500000,
      };

      const response = await request(app).post('/properties').send(propertyData).expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.description).toBe('');
    });
  });

  describe('GET /properties', () => {
    beforeEach(() => {
      propertyService.addProperty({
        address: '123 Main St, Melbourne, VIC 3000',
        salePrice: 500000,
        description: 'House 1',
      });

      propertyService.addProperty({
        address: '456 Oak Ave, Melbourne, VIC 3000',
        salePrice: 600000,
        description: 'House 2',
      });

      propertyService.addProperty({
        address: '789 Pine Rd, Sydney, NSW 2000',
        salePrice: 700000,
        description: 'House 3',
      });
    });

    it('should return all properties when no suburb filter is provided', async () => {
      const response = await request(app).get('/properties').expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(3);
      expect(response.body.data).toHaveLength(3);
    });

    it('should filter properties by suburb', async () => {
      const response = await request(app).get('/properties?suburb=Melbourne').expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(2);
      expect(response.body.data).toHaveLength(2);
      expect(
        response.body.data.every((p: { address: string }) => p.address.includes('Melbourne'))
      ).toBe(true);
    });

    it('should include price comparison in search results', async () => {
      const response = await request(app).get('/properties?suburb=Melbourne').expect(200);

      expect(response.body.data[0]).toHaveProperty('address');
      expect(response.body.data[0]).toHaveProperty('salePrice');
      expect(response.body.data[0]).toHaveProperty('priceComparison');
      expect(['above', 'below', 'equal', 'no_data']).toContain(
        response.body.data[0].priceComparison
      );
    });

    it('should return empty array for non-existent suburb', async () => {
      const response = await request(app).get('/properties?suburb=Perth').expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(0);
      expect(response.body.data).toHaveLength(0);
    });

    it('should handle case-insensitive suburb search', async () => {
      const response = await request(app).get('/properties?suburb=melbourne').expect(200);

      expect(response.body.count).toBe(2);
    });

    it('should return 400 when suburb query is too short', async () => {
      const response = await request(app).get('/properties?suburb=A').expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/health').expect(200);

      expect(response.body.status).toBe('ok');
    });
  });
});
