import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get Started | Hire Software & Web Developers | Gatecode',
  description: 'Start your digital transformation journey with Gatecode Technologies. Share your requirements for custom software development, web & mobile app engineering, and digital solutions.',
  alternates: {
    canonical: 'https://www.gatecode.in/get-started',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Get Started | Hire Software & Web Developers | Gatecode',
    description: 'Start your digital transformation journey with Gatecode Technologies. Share your requirements for custom software development, web & mobile app engineering, and digital solutions.',
    url: 'https://www.gatecode.in/get-started',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Get Started | Hire Software & Web Developers | Gatecode',
    description: 'Start your digital transformation journey with Gatecode Technologies. Share your requirements for custom software development.',
  },
};

export default function GetStartedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

