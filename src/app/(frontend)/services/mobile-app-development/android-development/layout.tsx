import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Android App Development Company in Jaipur | Custom Apps',
  description:
    'Android app development company offering custom mobile apps with innovative designs, advanced features, and scalable solutions for businesses.',
  alternates: {
    canonical: '/services/mobile-app-development/android-development',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Android App Development Company in Jaipur | Custom Apps',
    description:
      'Android app development company offering custom mobile apps with innovative designs, advanced features, and scalable solutions for businesses.',
    url: 'https://www.gatecode.in/services/mobile-app-development/android-development',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Android App Development Company in Jaipur | Custom Apps',
    description:
      'Android app development company offering custom mobile apps with innovative designs, advanced features, and scalable solutions for businesses.',
  },
};

export default function AndroidAppDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
