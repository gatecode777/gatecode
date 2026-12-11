import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Best Graphic Design Company in India | Graphic Design Agency',
  description: 'Gatecode Technologies is the best graphic design company in India. We provide graphic design services in India, logo design and brand identity, social media graphic design services, and custom packaging visuals.',
  alternates: {
    canonical: '/services/graphic-design',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Best Graphic Design Company in India | Graphic Design Agency',
    description: 'Gatecode Technologies is the best graphic design company in India offering graphic design services in India, logo and brand design, and social media graphic design services.',
    url: 'https://www.gatecode.in/services/graphic-design',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Best Graphic Design Company in India | Graphic Design Agency',
    description: 'Gatecode Technologies is the best graphic design company in India offering graphic design services in India, logo and brand design, and social media graphic design services.',
  },
};

export default function GraphicDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
