export type PropertyType = 'apartment' | 'studio' | 'house';

export interface Property {
  id: string;
  lat: number;
  lng: number;
  price: number;
  photo: string;
  type: PropertyType;
  title: string;
  rating: number;
}

