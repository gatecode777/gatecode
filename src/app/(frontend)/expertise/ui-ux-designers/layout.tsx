import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hire Dedicated UI/UX Designers in India | Gatecode',
  description: 'Hire UI/UX designers from Gatecode Technologies for web and mobile app design, Figma prototyping and UI/UX development.',
  alternates: {
    canonical: 'https://www.gatecode.in/expertise/ui-ux-designers',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Hire Dedicated UI/UX Designers in India | Gatecode',
    description: 'Hire UI/UX designers from Gatecode Technologies for web and mobile app design, Figma prototyping and UI/UX development.',
    url: 'https://www.gatecode.in/expertise/ui-ux-designers',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Hire Dedicated UI/UX Designers in India | Gatecode',
    description: 'Hire UI/UX designers from Gatecode Technologies for web and mobile app design, Figma prototyping and UI/UX development.',
  },
};

export default function UIUXDesignersExpertiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

