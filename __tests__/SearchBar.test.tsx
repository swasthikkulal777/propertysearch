import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '@/components/SearchBar';
import type { Property } from '@/types/property';

const mockProperty: Property = {
  id: 'p-test',
  lat: 0,
  lng: 0,
  price: 3200,
  photo: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
  type: 'apartment',
  title: 'Test property',
  rating: 4.5,
};

describe('SearchBar', () => {
  it('emits filter updates when price range changes', () => {
    const onFiltersChange = jest.fn();
    render(
      <SearchBar
        filters={{ priceRange: [3200, 6100], types: ['apartment', 'studio', 'house'] }}
        absolutePriceRange={[1800, 7600]}
        availableTypes={['apartment', 'studio', 'house']}
        onFiltersChange={onFiltersChange}
        recentlyViewed={[mockProperty]}
      />,
    );

    const minSlider = screen.getByLabelText(/minimum price/i);
    fireEvent.change(minSlider, { target: { value: '3500' } });

    expect(onFiltersChange).toHaveBeenCalledWith(
      expect.objectContaining({ priceRange: [3500, 6100] }),
    );
  });

  it('toggles property types', () => {
    const onFiltersChange = jest.fn();
    render(
      <SearchBar
        filters={{ priceRange: [3200, 6100], types: ['apartment', 'studio', 'house'] }}
        absolutePriceRange={[1800, 7600]}
        availableTypes={['apartment', 'studio', 'house']}
        onFiltersChange={onFiltersChange}
        recentlyViewed={[]}
      />,
    );

    const apartmentChip = screen.getByRole('option', { name: /apartment/i });
    fireEvent.click(apartmentChip);

    expect(onFiltersChange).toHaveBeenCalledWith(
      expect.objectContaining({ types: expect.not.arrayContaining(['apartment']) }),
    );
  });
});

