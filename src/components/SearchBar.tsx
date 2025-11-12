'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Property } from '@/types/property';
import { clampPriceRange } from '@/utils/mapHelpers';

type SearchBarProps = {
  filters: {
    priceRange: [number, number];
    types: string[];
  };
  absolutePriceRange: [number, number];
  availableTypes: string[];
  onFiltersChange: (update: { priceRange?: [number, number]; types?: string[] }) => void;
  recentlyViewed: Property[];
  onRecentClick?: (property: Property) => void;
};

const POPULAR_DESTINATIONS = [
  'Bangalore, India',
  'Mumbai, India',
  'Delhi, India',
  'Goa, India',
  'Hyderabad, India',
  'Chennai, India',
  'Pune, India',
  'Kolkata, India',
  'Jaipur, India',
  'Kochi, India',
];

const SearchBar = ({
  filters,
  absolutePriceRange,
  availableTypes,
  onFiltersChange,
  recentlyViewed,
  onRecentClick,
}: SearchBarProps) => {
  const [location, setLocation] = useState('Bangalore, India');
  const [checkInDate, setCheckInDate] = useState<string>('');
  const [checkOutDate, setCheckOutDate] = useState<string>('');
  const [guestCount, setGuestCount] = useState<number>(2);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const formatDate = useCallback((dateString: string): string => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }, []);

  const formattedBadge = useMemo(() => {
    if (!checkInDate || !checkOutDate) return null;
    return `${new Date(checkInDate).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    })} → ${new Date(checkOutDate).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    })}`;
  }, [checkInDate, checkOutDate]);

  const handleLocationChange = useCallback((value: string) => {
    setLocation(value);
    if (value.length > 0) {
      const filtered = POPULAR_DESTINATIONS.filter(dest =>
        dest.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, []);

  const handleLocationSelect = useCallback((selectedLocation: string) => {
    setLocation(selectedLocation);
    setShowSuggestions(false);
    setSuggestions([]);
  }, []);

  const priceFormatter = useMemo(
    () =>
      new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }),
    [],
  );

  const handlePriceInput = useCallback(
    (value: number, handle: 'min' | 'max') => {
      const nextRange =
        handle === 'min'
          ? clampPriceRange([value, filters.priceRange[1]], absolutePriceRange)
          : clampPriceRange([filters.priceRange[0], value], absolutePriceRange);
      onFiltersChange({ priceRange: nextRange });
    },
    [absolutePriceRange, filters.priceRange, onFiltersChange],
  );

  const handleTypeToggle = useCallback(
    (type: string) => {
      const normalized = type.toLowerCase();
      const active = new Set(filters.types.map(current => current.toLowerCase()));
      if (active.has(normalized)) {
        const nextTypes = filters.types.filter(item => item.toLowerCase() !== normalized);
        onFiltersChange({ types: nextTypes });
      } else {
        onFiltersChange({ types: [...filters.types, normalized] });
      }
    },
    [filters.types, onFiltersChange],
  );

  const resetTypes = useCallback(() => {
    onFiltersChange({ types: availableTypes.map(type => type.toLowerCase()) });
  }, [availableTypes, onFiltersChange]);

  return (
    <section
      className={`search-shell ${isScrolled ? 'search-shell--scrolled' : ''}`}
      aria-label="Property search"
    >
      <div className="search-pill" role="search">
        <div className="search-pill__field search-pill__field--location">
          <label htmlFor="search-location" className="search-pill__label">
            Where
          </label>
          <div className="search-pill__location-wrapper">
            <input
              id="search-location"
              name="location"
              value={location}
              onChange={event => handleLocationChange(event.target.value)}
              onFocus={() => {
                if (location.length > 0) {
                  const filtered = POPULAR_DESTINATIONS.filter(dest =>
                    dest.toLowerCase().includes(location.toLowerCase())
                  );
                  setSuggestions(filtered);
                  setShowSuggestions(filtered.length > 0);
                } else {
                  setSuggestions(POPULAR_DESTINATIONS);
                  setShowSuggestions(true);
                }
              }}
              onBlur={() => {
                setTimeout(() => setShowSuggestions(false), 200);
              }}
              placeholder="Search destinations"
              className="search-pill__input"
              aria-label="Search location"
              autoComplete="off"
            />
            {showSuggestions && suggestions.length > 0 && (
              <div className="search-pill__suggestions">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="search-pill__suggestion-item"
                    onClick={() => handleLocationSelect(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="search-pill__divider" role="presentation" />

        <div className="search-pill__field">
          <label htmlFor="search-checkin" className="search-pill__label">
            Check in
          </label>
          <div className="search-pill__date-wrapper">
            <input
              id="search-checkin"
              type="date"
              value={checkInDate}
              onChange={event => setCheckInDate(event.target.value)}
              className="search-pill__input search-pill__input--date"
              aria-label="Check-in date"
            />
            {checkInDate && (
              <span className="search-pill__date-display">{formatDate(checkInDate)}</span>
            )}
            {!checkInDate && (
              <span className="search-pill__date-placeholder">dd-mm-yyyy</span>
            )}
          </div>
        </div>

        <div className="search-pill__divider" role="presentation" />

        <div className="search-pill__field">
          <label htmlFor="search-checkout" className="search-pill__label">
            Check out
          </label>
          <div className="search-pill__date-wrapper">
            <input
              id="search-checkout"
              type="date"
              value={checkOutDate}
              onChange={event => setCheckOutDate(event.target.value)}
              className="search-pill__input search-pill__input--date"
              aria-label="Check-out date"
            />
            {checkOutDate && (
              <span className="search-pill__date-display">{formatDate(checkOutDate)}</span>
            )}
            {!checkOutDate && (
              <span className="search-pill__date-placeholder">dd-mm-yyyy</span>
            )}
          </div>
        </div>

        <div className="search-pill__divider" role="presentation" />

        <div className="search-pill__field">
          <label htmlFor="search-guests" className="search-pill__label">
            Guests
          </label>
          <input
            id="search-guests"
            type="number"
            min={1}
            max={10}
            value={guestCount}
            onChange={event => setGuestCount(Number(event.target.value))}
            className="search-pill__input search-pill__input--guests"
            aria-label="Number of guests"
          />
        </div>

        <button
          type="button"
          className="search-pill__submit"
          aria-label="Search for properties"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M21 21l-5.197-5.197m0 0A7 7 0 1010.607 3a7 7 0 005.196 12.803z"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="search-filters" aria-label="Filters">
        <div className="search-filters__prices">
          <div className="search-filters__header">
            <h2>Price range</h2>
            <span>
              {priceFormatter.format(filters.priceRange[0])} –{' '}
              {priceFormatter.format(filters.priceRange[1])}
            </span>
          </div>
          <div className="search-filters__sliders">
            <input
              type="range"
              min={absolutePriceRange[0]}
              max={absolutePriceRange[1]}
              value={filters.priceRange[0]}
              onChange={event => handlePriceInput(Number(event.target.value), 'min')}
              aria-label="Minimum price"
            />
            <input
              type="range"
              min={absolutePriceRange[0]}
              max={absolutePriceRange[1]}
              value={filters.priceRange[1]}
              onChange={event => handlePriceInput(Number(event.target.value), 'max')}
              aria-label="Maximum price"
            />
          </div>
        </div>

        <div className="search-filters__types">
          <div className="search-filters__header">
            <h2>Stay type</h2>
            <button type="button" onClick={resetTypes} className="search-filters__reset">
              Reset
            </button>
          </div>
          <div className="search-filters__chips" role="listbox" aria-label="Property type">
            {availableTypes.map(type => {
              const normalized = type.toLowerCase();
              const isActive = filters.types
                .map(current => current.toLowerCase())
                .includes(normalized);
              return (
                <button
                  key={type}
                  type="button"
                  role="option"
                  aria-pressed={isActive}
                  className={`search-filters__chip ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleTypeToggle(type)}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="recently-viewed" aria-label="Recently viewed properties">
        <div className="recently-viewed__title">
          <span>Recently viewed</span>
          {formattedBadge && <span className="recently-viewed__dates">{formattedBadge}</span>}
        </div>
        {recentlyViewed.length === 0 ? (
          <p className="recently-viewed__empty">Start exploring to see your recent stays here.</p>
        ) : (
          <div className="recently-viewed__list">
            {recentlyViewed.map(property => (
              <Link
                key={property.id}
                href={`/property/${property.id}`}
                className="recently-viewed__item"
                onClick={() => onRecentClick?.(property)}
              >
                <div className="recently-viewed__thumb">
                  <Image
                    src={property.photo}
                    alt={property.title}
                    fill
                    sizes="80px"
                    className="recently-viewed__image"
                    loading="lazy"
                  />
                </div>
                <div className="recently-viewed__meta">
                  <span className="recently-viewed__name">{property.title}</span>
                  <span className="recently-viewed__price">
                    {priceFormatter.format(property.price)} • {property.type}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SearchBar;

