import type { Property } from '@/types/property';

export type ViewportBounds = {
  north: number;
  south: number;
  east: number;
  west: number;
};

export type FilterState = {
  priceRange: [number, number];
  types: string[];
};

export const getAbsolutePriceRange = (items: Property[]): [number, number] => {
  if (!items.length) {
    return [0, 0];
  }
  const prices = items.map(item => item.price);
  return [Math.min(...prices), Math.max(...prices)];
};

export const filterByControls = (
  items: Property[],
  { priceRange, types }: FilterState,
): Property[] => {
  const [minPrice, maxPrice] = priceRange;
  const normalizedTypes = new Set(types.map(type => type.toLowerCase()));
  return items.filter(({ price, type }) => {
    const withinPrice = price >= minPrice && price <= maxPrice;
    const matchesType = normalizedTypes.size === 0 || normalizedTypes.has(type.toLowerCase());
    return withinPrice && matchesType;
  });
};

export const propertiesWithinBounds = (
  items: Property[],
  bounds: ViewportBounds | null,
): Property[] => {
  if (!bounds) return items;
  const { north, south, east, west } = bounds;
  return items.filter(({ lat, lng }) => {
    const withinLat = lat >= south && lat <= north;
    const withinLng =
      west < east ? lng >= west && lng <= east : lng >= west || lng <= east;
    return withinLat && withinLng;
  });
};

export const getBoundsForProperties = (items: Property[]): ViewportBounds | null => {
  if (!items.length) return null;
  let north = -Infinity;
  let south = Infinity;
  let east = -Infinity;
  let west = Infinity;

  items.forEach(({ lat, lng }) => {
    if (lat > north) north = lat;
    if (lat < south) south = lat;
    if (lng > east) east = lng;
    if (lng < west) west = lng;
  });

  return { north, south, east, west };
};

export const clampPriceRange = (
  nextRange: [number, number],
  absolute: [number, number],
): [number, number] => {
  const [absMin, absMax] = absolute;
  const [min, max] = nextRange;
  const coercedMin = Math.max(absMin, Math.min(min, absMax));
  const coercedMax = Math.max(absMin, Math.min(max, absMax));
  return coercedMin > coercedMax ? [coercedMax, coercedMin] : [coercedMin, coercedMax];
};

export const toFeatureCollection = (items: Property[]) => ({
  type: 'FeatureCollection' as const,
  features: items.map(item => ({
    type: 'Feature' as const,
    geometry: {
      type: 'Point' as const,
      coordinates: [item.lng, item.lat] as [number, number],
    },
    properties: {
      id: item.id,
      price: item.price,
      type: item.type,
      title: item.title,
      photo: item.photo,
      rating: item.rating,
    },
  })),
});

