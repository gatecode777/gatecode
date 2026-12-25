import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Best Graphic Design Company in India | Graphic Design Agency',
  description: 'Graphic design services in India from Gatecode Technologies: logo design, brand identity, social media graphics and custom packaging visuals.',
  alternates: {
    canonical: '/services/graphic-design',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Best Graphic Design Company in India | Graphic Design Agency',
    description: 'Graphic design services in India from Gatecode Technologies: logo design, brand identity, social media graphics and custom packaging visuals.',
    url: 'https://www.gatecode.in/services/graphic-design',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Best Graphic Design Company in India | Graphic Design Agency',
    description: 'Graphic design services in India from Gatecode Technologies: logo design, brand identity, social media graphics and custom packaging visuals.',
  },
};

export default function GraphicDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
