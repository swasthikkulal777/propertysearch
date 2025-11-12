'use client';

import { memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Property } from '@/types/property';

type SidebarListProps = {
  properties: Property[];
  highlightedId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (property: Property) => void;
};

const SidebarList = ({ properties, highlightedId, onHover, onSelect }: SidebarListProps) => {
  if (properties.length === 0) {
    return (
      <div className="sidebar-empty">
        <h2>No stays in view</h2>
        <p>Zoom around the map or tweak filters to discover more stays across Bangalore.</p>
      </div>
    );
  }

  return (
    <div className="sidebar-list" role="list">
      {properties.map(property => {
        const isHighlighted = property.id === highlightedId;
        return (
          <article
            key={property.id}
            role="listitem"
            className={`sidebar-card ${isHighlighted ? 'is-highlighted' : ''}`}
            onMouseEnter={() => onHover(property.id)}
            onMouseLeave={() => onHover(null)}
          >
            <div
              role="button"
              tabIndex={0}
              aria-label={`Preview ${property.title}`}
              onClick={() => onSelect(property)}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelect(property);
                }
              }}
              onFocus={() => onHover(property.id)}
              onBlur={() => onHover(null)}
              className="sidebar-card__inner"
            >
              <div className="sidebar-card__media">
                <Image
                  src={property.photo}
                  alt={property.title}
                  fill
                  sizes="(max-width: 768px) 40vw, 120px"
                  className="sidebar-card__image"
                  loading="lazy"
                />
              </div>
              <div className="sidebar-card__content">
                <div className="sidebar-card__top">
                  <span className="sidebar-card__type">
                    {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                  </span>
                  <span className="sidebar-card__rating" aria-label={`Rated ${property.rating}`}>
                    ★ {property.rating.toFixed(1)}
                  </span>
                </div>
                <h3>{property.title}</h3>
                <p className="sidebar-card__price">
                  ₹{property.price.toLocaleString()} <span>/ night</span>
                </p>
              </div>
            </div>
            <Link
              href={`/property/${property.id}`}
              className="sidebar-card__link"
              onClick={() => onSelect(property)}
            >
              View listing
            </Link>
          </article>
        );
      })}
    </div>
  );
};

export default memo(SidebarList);

