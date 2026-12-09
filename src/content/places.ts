/**
 * Location pages. Only cities listed here get a page and appear in links;
 * add a city here when its page is written in content/locations.ts (see the SEO playbook).
 * The sitemap and the city links on other pages are built from this list.
 */
export type Place = { slug: string; name: string };

export const PLACES: Place[] = [
  { slug: 'jaipur', name: 'Jaipur' },
  { slug: 'delhi', name: 'Delhi' },
  { slug: 'gurugram', name: 'Gurugram' },
  { slug: 'mumbai', name: 'Mumbai' },
  { slug: 'pune', name: 'Pune' },
];

export const CITY_LINKS = PLACES.map((p) => ({ label: p.name, href: `/locations/${p.slug}` }));
