'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Property } from '@/types/property';

const STORAGE_KEY = 'recently-viewed-properties';
const MAX_ITEMS = 5;

const serialize = (items: string[]) => JSON.stringify(items);
const deserialize = (payload: string | null): string[] => {
  if (!payload) return [];
  try {
    const parsed = JSON.parse(payload);
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch {
    return [];
  }
};

const useSessionViewed = (catalogue: Property[]) => {
  const [ids, setIds] = useState<string[]>([]);
  const catalogueRef = useRef(catalogue);

  useEffect(() => {
    catalogueRef.current = catalogue;
  }, [catalogue]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const initial = deserialize(sessionStorage.getItem(STORAGE_KEY));
    setIds(initial.slice(0, MAX_ITEMS));
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    sessionStorage.setItem(STORAGE_KEY, serialize(ids));
  }, [ids]);

  const pushViewed = useCallback((input: Property | string) => {
    const id = typeof input === 'string' ? input : input.id;
    setIds(prev => {
      const next = [id, ...prev.filter(existing => existing !== id)];
      return next.slice(0, MAX_ITEMS);
    });
  }, []);

  const recentlyViewed = useMemo(() => {
    const lookup = new Map(catalogueRef.current.map(item => [item.id, item]));
    return ids
      .map(identifier => lookup.get(identifier))
      .filter((item): item is Property => Boolean(item));
  }, [ids]);

  return { recentlyViewed, pushViewed };
};

export default useSessionViewed;

