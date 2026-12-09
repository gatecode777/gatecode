import type { Metadata } from 'next';
import LocationPage from '@/components/frontend/Flow/page/LocationPage';
import { CITIES, getCity } from '@/content/locations';

// Only the cities in content/locations.ts have pages; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  const url = `https://www.gatecode.in/locations/${city.slug}`;
  return {
    title: { absolute: city.meta.title },
    description: city.meta.description,
    keywords: city.meta.keywords,
    alternates: { canonical: `/locations/${city.slug}` },
    openGraph: {
      title: city.meta.title,
      description: city.meta.description,
      url,
      siteName: 'Gatecode Technologies',
      locale: 'en_IN',
      type: 'website',
      images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    },
    twitter: { card: 'summary_large_image', title: city.meta.title, description: city.meta.description, images: ['/images/og-default.webp'] },
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  return <LocationPage city={getCity(city)} />;
}
