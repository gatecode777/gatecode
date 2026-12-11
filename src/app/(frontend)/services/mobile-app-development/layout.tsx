import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mobile App Development Services In Jaipur | Android & Ios Apps',
  description: 'Mobile app development services for custom Android & iOS apps with innovative designs, advanced features, and scalable solutions for businesses.',
  alternates: {
    canonical: '/services/mobile-app-development',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Mobile App Development Services In Jaipur | Android & Ios Apps',
    description: 'Mobile app development services for custom Android & iOS apps with innovative designs, advanced features, and scalable solutions for businesses.',
    url: 'https://www.gatecode.in/services/mobile-app-development',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Mobile App Development Services In Jaipur | Android & Ios Apps',
    description: 'Mobile app development services for custom Android & iOS apps with innovative designs, advanced features, and scalable solutions for businesses.',
  },
};

export default function MobileAppDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
