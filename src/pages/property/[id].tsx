import { useEffect, useMemo } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import properties from '@/data/properties';
import type { Property } from '@/types/property';
import useSessionViewed from '@/hooks/useSessionViewed';

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => <div className="map-skeleton map-skeleton--detail">Loading map…</div>,
});

type PropertyExtras = {
  description: string;
  amenities: string[];
  sleeps: number;
  baths: number;
  area: number;
};

const extras: Record<string, PropertyExtras> = {
  p1: {
    description:
      'Soak up Bangalore sunshine from this airy 1BHK. Floor-to-ceiling windows, a breezy balcony, and curated art make city breaks feel effortless.',
    amenities: ['Self check-in', 'Work desk', 'In-unit laundry', 'High-speed Wi-Fi', 'Smart TV'],
    sleeps: 2,
    baths: 1,
    area: 58,
  },
  p2: {
    description:
      'A green courtyard leads into this heritage villa with hand-crafted furniture, teak accents, and a calming reading nook overlooking the garden.',
    amenities: ['Full kitchen', 'Private garden', 'Washer & dryer', 'Rain shower', 'Chef services'],
    sleeps: 4,
    baths: 2,
    area: 142,
  },
  p3: {
    description:
      'Thoughtful micro-living meets design flair. This studio features a Murphy bed, acoustic panels, and a 4-minute stroll to the metro.',
    amenities: ['Dedicated workspace', 'Espresso machine', 'Smart lighting', 'Keyless entry'],
    sleeps: 2,
    baths: 1,
    area: 34,
  },
  p4: {
    description:
      'Elevated on the 23rd floor, this luxury 2BHK wraps you in skyline views, a soaking tub, and a terrace perfect for twilight dinners.',
    amenities: ['Infinity pool access', 'Concierge', 'Bathtub', 'Gym access', 'Smart home controls'],
    sleeps: 4,
    baths: 2,
    area: 128,
  },
  p5: {
    description:
      'A value-packed studio with everything dialed for remote work: ergonomic seating, mesh Wi-Fi, and a fully stocked kitchenette.',
    amenities: ['Ergonomic chair', '24/7 check-in', 'Filtered water', 'Weekly cleaning'],
    sleeps: 2,
    baths: 1,
    area: 32,
  },
  p6: {
    description:
      'Heritage detailing, courtyards, and airy rooms make this family home feel like a private retreat beside the lush Cubbon Park.',
    amenities: ['Breakfast hamper', 'Patio dining', 'Library corner', 'Parking', 'Board games'],
    sleeps: 6,
    baths: 2,
    area: 176,
  },
  p7: {
    description:
      'Neutral tones and soft lighting set the mood in this stylish 1BHK. Enjoy an evening on the balcony with sweeping views of the city skyline.',
    amenities: ['Rooftop deck', 'Soundbar', 'Washer', 'Chef-grade cookware'],
    sleeps: 3,
    baths: 1,
    area: 76,
  },
  p8: {
    description:
      'Designer interiors, bespoke furniture, and exclusive access to a temperature-controlled pool define this boutique apartment.',
    amenities: ['Pool access', 'Daily housekeeping', 'Sonos audio', 'Climate control', 'Secure parking'],
    sleeps: 4,
    baths: 2,
    area: 102,
  },
  p9: {
    description:
      'Spread out in this contemporary family home with modular kitchen, dedicated play corner, and a private patio for weekend brunches.',
    amenities: ['Baby-friendly', 'Play corner', 'Outdoor grill', 'Two-car parking', 'Water purifier'],
    sleeps: 6,
    baths: 3,
    area: 164,
  },
};

type ExtendedProperty = Property & PropertyExtras;

type PropertyPageProps = {
  property: ExtendedProperty;
};

const PropertyViewClient = ({ property }: PropertyPageProps) => {
  const { pushViewed } = useSessionViewed(properties);
  const highlight = useMemo(
    () => property.title.split(' ').slice(0, 2).join(' '),
    [property.title],
  );
  useEffect(() => {
    pushViewed(property.id);
  }, [property.id, pushViewed]);

  return (
    <section className="detail-content">
      <div className="detail-hero">
        <Image
          src={property.photo}
          alt={property.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 70vw"
          className="detail-hero__image"
        />
        <div className="detail-hero__overlay">
          <span>{highlight}</span>
          <span>★ {property.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="detail-body">
        <div className="detail-body__primary">
          <h1>{property.title}</h1>
          <p className="detail-body__meta">
            Sleeps {property.sleeps} · {property.baths} bath{property.baths > 1 ? 's' : ''} ·{' '}
            {property.area} m² · {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
          </p>
          <p className="detail-body__description">{property.description}</p>

          <div className="detail-body__section">
            <h2>Amenities</h2>
            <ul className="detail-amenities">
              {property.amenities.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="detail-body__aside">
          <div className="detail-booking">
            <div>
              <span className="detail-booking__price">₹{property.price.toLocaleString()}</span>
              <span className="detail-booking__per">night</span>
            </div>
            <button type="button" className="detail-booking__cta">
              Reserve
            </button>
            <p>Flexible cancellation · Instant confirmation</p>
          </div>
          <Link href="/" className="detail-back">
            ← Back to map
          </Link>
        </aside>
      </div>

      <div className="detail-map">
        <h2>Location</h2>
        <MapView properties={[property]} highlightedId={property.id} />
      </div>
    </section>
  );
};

const PropertyPage: NextPage<PropertyPageProps> = ({ property }) => (
  <>
    <Head>
      <title>{`${property.title} · StaySense`}</title>
      <meta
        name="description"
        content={`${property.title} · ${property.type} in Bangalore · ₹${property.price} per night`}
      />
      <meta property="og:title" content={`${property.title} · StaySense`} />
      <meta property="og:description" content={property.description} />
      <meta property="og:image" content={property.photo} />
      <meta property="og:type" content="article" />
      <meta property="og:url" content={`https://staysense.app/property/${property.id}`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${property.title} · StaySense`} />
      <meta name="twitter:description" content={property.description} />
      <meta name="twitter:image" content={property.photo} />
    </Head>

    <main className="detail-shell">
      <PropertyViewClient property={property} />
    </main>
  </>
);

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = properties.map(property => ({
    params: { id: property.id },
  }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<PropertyPageProps> = async ({ params }) => {
  const id = params?.id as string | undefined;
  if (!id) {
    return { notFound: true };
  }

  const base = properties.find(property => property.id === id);
  if (!base) {
    return { notFound: true };
  }

  const extra = extras[id] ?? extras.p1;
  const property = { ...base, ...extra };

  return {
    props: {
      property,
    },
  };
};

export default PropertyPage;

