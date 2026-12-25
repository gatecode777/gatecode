import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website Development Company in Jaipur | Gatecode',
  description: 'Custom, CMS and e-commerce website development in Jaipur from Gatecode Technologies, for businesses across India.',
  alternates: {
    canonical: '/services/web-development',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Website Development Company in India | Web Design & Development Services',
    description: 'Custom, CMS and e-commerce website development in Jaipur from Gatecode Technologies, for businesses across India.',
    url: 'https://www.gatecode.in/services/web-development',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Website Development Company in India | Web Design & Development Services',
    description: 'Custom, CMS and e-commerce website development in Jaipur from Gatecode Technologies, for businesses across India.',
  },
};

export default function WebDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
