import { filterByControls, getAbsolutePriceRange } from '@/utils/mapHelpers';
import type { Property } from '@/types/property';

const sample: Property[] = [
  { id: 'a', lat: 0, lng: 0, price: 2000, photo: '', type: 'studio', title: 'Studio', rating: 4.2 },
  { id: 'b', lat: 0, lng: 0, price: 4000, photo: '', type: 'apartment', title: 'Apartment', rating: 4.6 },
  { id: 'c', lat: 0, lng: 0, price: 6000, photo: '', type: 'house', title: 'House', rating: 4.9 },
];

describe('filterByControls', () => {
  it('calculates absolute price range', () => {
    expect(getAbsolutePriceRange(sample)).toEqual([2000, 6000]);
  });

  it('filters by price and type', () => {
    const result = filterByControls(sample, {
      priceRange: [2500, 6500],
      types: ['apartment', 'house'],
    });
    expect(result.map(item => item.id)).toEqual(['b', 'c']);
  });
});

