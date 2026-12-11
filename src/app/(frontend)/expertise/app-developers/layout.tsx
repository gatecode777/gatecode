import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dedicated App Developers in India | Android & iOS Team',
  description: 'Dedicated app developers delivering Android, iOS, and cross-platform solutions with expert teams, scalable technology, and reliable development support.',
  alternates: {
    canonical: 'https://www.gatecode.in/expertise/app-developers',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Dedicated App Developers in India | Android & iOS Team',
    description: 'Dedicated app developers delivering Android, iOS, and cross-platform solutions with expert teams, scalable technology, and reliable development support.',
    url: 'https://www.gatecode.in/expertise/app-developers',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Dedicated App Developers in India | Android & iOS Team',
    description: 'Dedicated app developers delivering Android, iOS, and cross-platform solutions with expert teams, scalable technology, and reliable development support.',
  },
};

export default function AppDevelopersExpertiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

