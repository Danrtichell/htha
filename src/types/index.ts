export interface Property {
  id: string;
  address: string;
  salePrice: number;
  description: string;
  createdAt: string;
}

export interface PropertyInput {
  address: string;
  salePrice: number;
  description?: string;
}

export interface PropertySearchResult {
  address: string;
  salePrice: number;
  priceComparison: 'above' | 'below' | 'equal' | 'no_data';
  averageSuburbPrice: number | null;
}

export type PriceComparison = 'above' | 'below' | 'equal' | 'no_data';
