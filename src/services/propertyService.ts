import { v4 as uuidv4 } from 'uuid';
import { Property, PropertyInput, PropertySearchResult, PriceComparison } from '../types';

class PropertyService {
  private properties: Property[] = [];

  /**
   * Add a new property
   */
  addProperty(propertyData: PropertyInput): Property {
    const { address, salePrice, description } = propertyData;

    const property: Property = {
      id: uuidv4(),
      address: address.trim(),
      salePrice: parseFloat(salePrice.toString()),
      description: description ? description.trim() : '',
      createdAt: new Date().toISOString(),
    };

    this.properties.push(property);
    return property;
  }

  /**
   * Extract suburb from address (assumes format like "123 Street Name, Suburb, State")
   */
  extractSuburb(address: string): string | null {
    if (!address) return null;

    // Common address format: "Street Address, Suburb, State Postcode"
    // Try to extract suburb (usually second comma-separated part)
    const parts = address.split(',').map(part => part.trim());

    if (parts.length >= 2) {
      // Suburb is typically the second part
      return parts[1];
    }

    return null;
  }

  /**
   * Calculate average price for properties in a suburb
   */
  calculateAveragePrice(suburb: string): number {
    const suburbProperties = this.properties.filter(prop => {
      const propSuburb = this.extractSuburb(prop.address);
      return propSuburb && propSuburb.toLowerCase() === suburb.toLowerCase();
    });

    if (suburbProperties.length === 0) {
      return 0;
    }

    const totalPrice = suburbProperties.reduce((sum, prop) => sum + prop.salePrice, 0);
    return totalPrice / suburbProperties.length;
  }

  /**
   * Compare property price to suburb average
   */
  compareToAverage(price: number, averagePrice: number): PriceComparison {
    if (averagePrice === 0) return 'no_data';

    const difference = price - averagePrice;
    const threshold = 0.01; // Small threshold to account for floating point precision

    if (Math.abs(difference) < threshold) {
      return 'equal';
    } else if (difference > 0) {
      return 'above';
    } else {
      return 'below';
    }
  }

  /**
   * Search properties with optional suburb filter
   */
  searchProperties(suburb: string | null = null): PropertySearchResult[] {
    let filteredProperties = [...this.properties];

    // Filter by suburb if provided
    if (suburb) {
      filteredProperties = filteredProperties.filter(prop => {
        const propSuburb = this.extractSuburb(prop.address);
        return propSuburb && propSuburb.toLowerCase() === suburb.toLowerCase();
      });
    }

    // Enrich with price comparison data
    return filteredProperties.map(prop => {
      const propSuburb = this.extractSuburb(prop.address);
      const averagePrice = propSuburb ? this.calculateAveragePrice(propSuburb) : 0;
      const priceComparison = this.compareToAverage(prop.salePrice, averagePrice);

      return {
        address: prop.address,
        salePrice: prop.salePrice,
        priceComparison: priceComparison,
        averageSuburbPrice: averagePrice > 0 ? averagePrice : null,
      };
    });
  }

  /**
   * Get all properties (for testing purposes)
   */
  getAllProperties(): Property[] {
    return [...this.properties];
  }

  /**
   * Clear all properties (for testing purposes)
   */
  clearAll(): void {
    this.properties = [];
  }
}

// Export singleton instance
export default new PropertyService();
