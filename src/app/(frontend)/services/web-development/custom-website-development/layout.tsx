import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Best Custom Website Development Services In Jaipur',
  description:
    'Get Custom Website Design, Development, Shopify And Ecommerce Services From A Professional Web Development Company To Grow Your Business Online.',
  alternates: {
    canonical: '/services/web-development/custom-website-development',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Best Custom Website Development Services In Jaipur',
    description:
      'Get Custom Website Design, Development, Shopify And Ecommerce Services From A Professional Web Development Company To Grow Your Business Online.',
    url: 'https://www.gatecode.in/services/web-development/custom-website-development',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Best Custom Website Development Services In Jaipur',
    description:
      'Get Custom Website Design, Development, Shopify And Ecommerce Services From A Professional Web Development Company To Grow Your Business Online.',
  },
};

export default function CustomWebsiteDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
