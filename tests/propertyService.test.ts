import propertyService from '../src/services/propertyService';

describe('PropertyService', () => {
  beforeEach(() => {
    // Clear properties before each test
    propertyService.clearAll();
  });

  describe('addProperty', () => {
    it('should add a property with all required fields', () => {
      const propertyData = {
        address: '123 Main St, Melbourne, VIC 3000',
        salePrice: 500000,
        description: 'A beautiful house',
      };

      const property = propertyService.addProperty(propertyData);

      expect(property).toHaveProperty('id');
      expect(property.address).toBe('123 Main St, Melbourne, VIC 3000');
      expect(property.salePrice).toBe(500000);
      expect(property.description).toBe('A beautiful house');
      expect(property).toHaveProperty('createdAt');
    });

    it('should trim whitespace from address and description', () => {
      const propertyData = {
        address: '  123 Main St, Melbourne, VIC 3000  ',
        salePrice: 500000,
        description: '  A beautiful house  ',
      };

      const property = propertyService.addProperty(propertyData);

      expect(property.address).toBe('123 Main St, Melbourne, VIC 3000');
      expect(property.description).toBe('A beautiful house');
    });

    it('should handle missing description', () => {
      const propertyData = {
        address: '123 Main St, Melbourne, VIC 3000',
        salePrice: 500000,
      };

      const property = propertyService.addProperty(propertyData);

      expect(property.description).toBe('');
    });
  });

  describe('extractSuburb', () => {
    it('should extract suburb from comma-separated address', () => {
      const address = '123 Main St, Melbourne, VIC 3000';
      const suburb = propertyService.extractSuburb(address);
      expect(suburb).toBe('Melbourne');
    });

    it('should return null for address without comma', () => {
      const address = '123 Main St';
      const suburb = propertyService.extractSuburb(address);
      expect(suburb).toBeNull();
    });

    it('should return null for empty address', () => {
      const suburb = propertyService.extractSuburb('');
      expect(suburb).toBeNull();
    });
  });

  describe('calculateAveragePrice', () => {
    it('should calculate average price for properties in a suburb', () => {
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

      const average = propertyService.calculateAveragePrice('Melbourne');
      expect(average).toBe(550000);
    });

    it('should return 0 for suburb with no properties', () => {
      const average = propertyService.calculateAveragePrice('Perth');
      expect(average).toBe(0);
    });
  });

  describe('compareToAverage', () => {
    it('should return "above" when price is higher than average', () => {
      const result = propertyService.compareToAverage(600000, 500000);
      expect(result).toBe('above');
    });

    it('should return "below" when price is lower than average', () => {
      const result = propertyService.compareToAverage(400000, 500000);
      expect(result).toBe('below');
    });

    it('should return "equal" when price equals average', () => {
      const result = propertyService.compareToAverage(500000, 500000);
      expect(result).toBe('equal');
    });

    it('should return "no_data" when average is 0', () => {
      const result = propertyService.compareToAverage(500000, 0);
      expect(result).toBe('no_data');
    });
  });

  describe('searchProperties', () => {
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

    it('should return all properties when no suburb filter is provided', () => {
      const results = propertyService.searchProperties();
      expect(results).toHaveLength(3);
    });

    it('should filter properties by suburb', () => {
      const results = propertyService.searchProperties('Melbourne');
      expect(results).toHaveLength(2);
      expect(results.every(r => r.address.includes('Melbourne'))).toBe(true);
    });

    it('should include price comparison in results', () => {
      const results = propertyService.searchProperties('Melbourne');

      expect(results[0]).toHaveProperty('address');
      expect(results[0]).toHaveProperty('salePrice');
      expect(results[0]).toHaveProperty('priceComparison');
      expect(['above', 'below', 'equal', 'no_data']).toContain(results[0].priceComparison);
    });

    it('should calculate correct price comparisons', () => {
      // Average for Melbourne: (500000 + 600000) / 2 = 550000
      const results = propertyService.searchProperties('Melbourne');

      const property500k = results.find(r => r.salePrice === 500000);
      const property600k = results.find(r => r.salePrice === 600000);

      expect(property500k?.priceComparison).toBe('below');
      expect(property600k?.priceComparison).toBe('above');
    });

    it('should handle case-insensitive suburb matching', () => {
      const results = propertyService.searchProperties('melbourne');
      expect(results).toHaveLength(2);
    });

    it('should return empty array for non-existent suburb', () => {
      const results = propertyService.searchProperties('Perth');
      expect(results).toHaveLength(0);
    });
  });
});
