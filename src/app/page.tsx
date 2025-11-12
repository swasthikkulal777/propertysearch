'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import properties from '@/data/properties';
import type { Property } from '@/types/property';
import SearchBar from '@/components/SearchBar';
import SidebarList from '@/components/SidebarList';
import useSessionViewed from '@/hooks/useSessionViewed';
import { filterByControls, getAbsolutePriceRange, type FilterState } from '@/utils/mapHelpers';

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => <div className="map-skeleton">Loading map…</div>,
});

const Home = () => {
  const allTypes = useMemo(
    () =>
      Array.from(new Set(properties.map(property => property.type.toLowerCase()))).sort(),
    [],
  );
  const absolutePriceRange = useMemo(() => getAbsolutePriceRange(properties), []);

  const [filters, setFilters] = useState<FilterState>({
    priceRange: absolutePriceRange,
    types: allTypes,
  });
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [visibleIds, setVisibleIds] = useState<string[]>(() =>
    properties.map(property => property.id),
  );

  const filtered = useMemo(
    () => filterByControls(properties, filters),
    [filters],
  );

  useEffect(() => {
    setVisibleIds(filtered.map(property => property.id));
  }, [filtered]);

  const visibleProperties = useMemo<Property[]>(() => {
    if (!visibleIds.length) return filtered;
    const lookup = new Set(visibleIds);
    return filtered.filter(property => lookup.has(property.id));
  }, [filtered, visibleIds]);

  const { recentlyViewed, pushViewed } = useSessionViewed(properties);

  const handleFiltersChange = useCallback(
    (update: Partial<FilterState>) => {
      setFilters(prev => ({
        priceRange: update.priceRange ?? prev.priceRange,
        types: update.types ?? prev.types,
      }));
    },
    [],
  );

  const handleVisibleChange = useCallback((ids: string[]) => {
    setVisibleIds(ids);
  }, []);

  const handleHover = useCallback((id: string | null) => {
    setHighlightedId(id);
  }, []);

  const handleSelect = useCallback(
    (property: Property) => {
      pushViewed(property);
      setHighlightedId(property.id);
    },
    [pushViewed],
  );

  const onMarkerClick = useCallback(
    (property: Property) => {
      pushViewed(property);
      setHighlightedId(property.id);
    },
    [pushViewed],
  );

  return (
    <div className="page-shell">
      <header className="page-header">
        <Link href="/" className="page-header__brand" aria-label="Go to homepage">
          <span aria-hidden>◎</span>
          <span>StaySense</span>
        </Link>
      
       
      </header>

      <SearchBar
        filters={filters}
        absolutePriceRange={absolutePriceRange}
        availableTypes={allTypes}
        onFiltersChange={handleFiltersChange}
        recentlyViewed={recentlyViewed}
        onRecentClick={handleSelect}
      />

      <main className="page-main">
        <div className="page-map">
          <MapView
            properties={filtered}
            highlightedId={highlightedId}
            onVisibleChange={handleVisibleChange}
            onMarkerHover={handleHover}
            onMarkerClick={onMarkerClick}
          />
        </div>
        <aside className="page-sidebar" aria-label="Visible properties">
          <SidebarList
            properties={visibleProperties}
            highlightedId={highlightedId}
            onHover={handleHover}
            onSelect={handleSelect}
          />
        </aside>
      </main>
    </div>
  );
};

export default Home;

