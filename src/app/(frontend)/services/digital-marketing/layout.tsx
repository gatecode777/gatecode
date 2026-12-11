import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Best Digital Marketing Company in Jaipur | Gatecode',
  description: 'Best digital marketing company in Jaipur offering SEO, Google Ads, SMM, and result-driven digital solutions to grow your business online.',
  alternates: {
    canonical: '/services/digital-marketing',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Best Digital Marketing Company in Jaipur | Gatecode',
    description: 'Best digital marketing company in Jaipur offering SEO, Google Ads, SMM, and result-driven digital solutions to grow your business online.',
    url: 'https://www.gatecode.in/services/digital-marketing',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Best Digital Marketing Company in Jaipur | Gatecode',
    description: 'Best digital marketing company in Jaipur offering SEO, Google Ads, SMM, and result-driven digital solutions to grow your business online.',
  },
};

export default function DigitalMarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
