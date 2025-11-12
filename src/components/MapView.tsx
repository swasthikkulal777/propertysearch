'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Supercluster from 'supercluster';
import type { Property } from '@/types/property';
import { propertiesWithinBounds, toFeatureCollection, type ViewportBounds } from '@/utils/mapHelpers';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

type MarkerRecord = {
  id: string;
  marker: L.Marker;
  element: HTMLButtonElement;
};

type MapViewProps = {
  properties: Property[];
  highlightedId: string | null;
  onVisibleChange?: (ids: string[]) => void;
  onMarkerHover?: (id: string | null) => void;
  onMarkerClick?: (property: Property) => void;
};

const INITIAL_VIEW = {
  center: [12.9719, 77.5946] as [number, number],
  zoom: 12,
};

const MapView = ({
  properties,
  highlightedId,
  onVisibleChange,
  onMarkerHover,
  onMarkerClick,
}: MapViewProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const propertyMarkersRef = useRef<MarkerRecord[]>([]);
  const clusterMarkersRef = useRef<L.Marker[]>([]);

  const propertyLookup = useMemo(
    () => new Map(properties.map(property => [property.id, property])),
    [properties],
  );

  const geojson = useMemo(() => toFeatureCollection(properties), [properties]);

  const cluster = useMemo(() => {
    const supercluster = new Supercluster({
      radius: 70,
      maxZoom: 16,
    });
    supercluster.load(
      geojson.features.map(feature => ({
        type: 'Feature',
        geometry: feature.geometry,
        properties: { ...feature.properties },
      })) as any,
    );
    return supercluster;
  }, [geojson]);

  const clearMarkers = useCallback(() => {
    propertyMarkersRef.current.forEach(({ marker }) => marker.remove());
    propertyMarkersRef.current = [];
    clusterMarkersRef.current.forEach(marker => marker.remove());
    clusterMarkersRef.current = [];
  }, []);

  const emitVisibleProperties = useCallback(() => {
    if (!mapRef.current || !onVisibleChange) return;
    const bounds = mapRef.current.getBounds();
    const viewport: ViewportBounds = {
      north: bounds.getNorth(),
      south: bounds.getSouth(),
      east: bounds.getEast(),
      west: bounds.getWest(),
    };
    const visible = propertiesWithinBounds(properties, viewport).map(item => item.id);
    onVisibleChange(visible);
  }, [onVisibleChange, properties]);

  const updateMarkerHighlight = useCallback(
    (activeId: string | null) => {
      propertyMarkersRef.current.forEach(record => {
        const iconElement = record.marker.getElement();
        if (iconElement) {
          const button = iconElement.querySelector('.map-marker') as HTMLElement;
          if (button) {
            if (record.id === activeId) {
              button.classList.add('map-marker--active');
            } else {
              button.classList.remove('map-marker--active');
            }
          }
        }
      });
    },
    [],
  );

  const createPropertyMarker = useCallback(
    (feature: any) => {
      const property = propertyLookup.get(feature.properties.id);
      if (!property || !mapRef.current) return;
      
      const markerHtml = `
        <button type="button" class="map-marker" aria-label="${property.title}, ₹${property.price} per night">
          <span class="map-marker__media" style="background-image:url('${property.photo}')"></span>
          <span class="map-marker__price">₹${property.price.toLocaleString()}</span>
        </button>
      `;

      const popupContent = `
        <div class="map-popup">
          <div class="map-popup__image" style="background-image:url('${property.photo}')"></div>
          <div class="map-popup__content">
            <div class="map-popup__header">
              <h3>${property.title}</h3>
              <span class="map-popup__price">₹${property.price.toLocaleString()}</span>
            </div>
            <div class="map-popup__meta">
              <span>★ ${property.rating.toFixed(1)}</span>
              <span>${property.type}</span>
            </div>
            <p>Fast Wi‑Fi • Self check-in • Air conditioning</p>
            <a class="map-popup__cta" href="/property/${property.id}">View listing</a>
          </div>
        </div>
      `;

      const marker = L.marker([feature.geometry.coordinates[1], feature.geometry.coordinates[0]], {
        icon: L.divIcon({
          html: markerHtml,
          className: 'custom-marker-div',
          iconSize: [60, 60],
          iconAnchor: [30, 60],
        }),
      })
        .bindPopup(popupContent, {
          closeButton: false,
          maxWidth: 320,
          className: 'map-popup-wrapper',
        })
        .addTo(mapRef.current);

      marker.on('mouseover', () => {
        const iconElement = marker.getElement();
        if (iconElement) {
          const button = iconElement.querySelector('.map-marker') as HTMLElement;
          if (button) {
            button.classList.add('map-marker--hovered');
            onMarkerHover?.(property.id);
          }
        }
      });

      marker.on('mouseout', () => {
        const iconElement = marker.getElement();
        if (iconElement) {
          const button = iconElement.querySelector('.map-marker') as HTMLElement;
          if (button) {
            button.classList.remove('map-marker--hovered');
            onMarkerHover?.(null);
          }
        }
      });

      marker.on('click', () => {
        onMarkerClick?.(property);
      });

      const iconElement = marker.getElement();
      const button = iconElement?.querySelector('.map-marker') as HTMLElement;
      
      propertyMarkersRef.current.push({ id: property.id, marker, element: button || iconElement });
    },
    [onMarkerClick, onMarkerHover, propertyLookup],
  );

  const createClusterMarker = useCallback(
    (feature: any) => {
      if (!mapRef.current) return;
      
      const clusterHtml = `
        <button type="button" class="map-cluster" aria-label="${feature.properties.point_count_abbreviated} listings">
          <span class="map-cluster__count">${feature.properties.point_count_abbreviated}</span>
        </button>
      `;

      const marker = L.marker([feature.geometry.coordinates[1], feature.geometry.coordinates[0]], {
        icon: L.divIcon({
          html: clusterHtml,
          className: 'custom-cluster-div',
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        }),
      }).addTo(mapRef.current);

      marker.on('click', () => {
        const expansionZoom = Math.min(
          cluster.getClusterExpansionZoom(feature.properties.cluster_id),
          18,
        );
        mapRef.current?.setView(
          [feature.geometry.coordinates[1], feature.geometry.coordinates[0]],
          expansionZoom,
          { animate: true, duration: 0.6 },
        );
      });

      clusterMarkersRef.current.push(marker);
    },
    [cluster],
  );

  const updateMarkers = useCallback(() => {
    if (!mapRef.current) return;
    clearMarkers();
    const bounds = mapRef.current.getBounds();
    const zoom = Math.floor(mapRef.current.getZoom());
    const clusterFeatures = cluster.getClusters(
      [bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth()],
      zoom,
    );
    clusterFeatures.forEach(feature => {
      if ((feature.properties as any)?.cluster) {
        createClusterMarker(feature);
      } else {
        createPropertyMarker(feature);
      }
    });
  }, [clearMarkers, cluster, createClusterMarker, createPropertyMarker]);

  useEffect(() => {
    if (mapRef.current || !containerRef.current) return;

    const map = L.map(containerRef.current, {
      center: INITIAL_VIEW.center,
      zoom: INITIAL_VIEW.zoom,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    const handleMoveEnd = () => {
      emitVisibleProperties();
      updateMarkers();
    };

    map.on('load', () => {
      updateMarkers();
      emitVisibleProperties();
    });
    map.on('moveend', handleMoveEnd);
    map.on('zoomend', handleMoveEnd);

    updateMarkers();
    emitVisibleProperties();

    return () => {
      map.off('moveend', handleMoveEnd);
      map.off('zoomend', handleMoveEnd);
      clearMarkers();
      map.remove();
      mapRef.current = null;
    };
  }, [clearMarkers, emitVisibleProperties, updateMarkers]);

  useEffect(() => {
    if (mapRef.current) {
      updateMarkers();
      emitVisibleProperties();
    }
  }, [emitVisibleProperties, updateMarkers, properties]);

  useEffect(() => {
    updateMarkerHighlight(highlightedId ?? null);
  }, [highlightedId, updateMarkerHighlight]);

  return <div ref={containerRef} className="map-container" aria-label="Map of properties" />;
};

export default MapView;
