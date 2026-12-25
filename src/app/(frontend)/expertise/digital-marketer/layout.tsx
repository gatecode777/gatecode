import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hire Dedicated Digital Marketers & SEO Experts | Gatecode',
  description: 'Hire digital marketers and SEO specialists from Gatecode Technologies in India for SEO, PPC ads and performance marketing.',
  alternates: {
    canonical: 'https://www.gatecode.in/expertise/digital-marketer',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Hire Dedicated Digital Marketers & SEO Experts | Gatecode',
    description: 'Hire digital marketers and SEO specialists from Gatecode Technologies in India for SEO, PPC ads and performance marketing.',
    url: 'https://www.gatecode.in/expertise/digital-marketer',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Hire Dedicated Digital Marketers & SEO Experts | Gatecode',
    description: 'Hire digital marketers and SEO specialists from Gatecode Technologies in India for SEO, PPC ads and performance marketing.',
  },
};

export default function DigitalMarketerExpertiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

