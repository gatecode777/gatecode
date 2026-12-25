import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hire Full Stack JavaScript Developers | Gatecode Tech',
  description: 'Hire JavaScript developers from Gatecode Technologies for full stack work, frontend UI, Node.js backends and custom JavaScript apps.',
  alternates: {
    canonical: 'https://www.gatecode.in/expertise/javascript-developers',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Hire Full Stack JavaScript Developers | Gatecode Tech',
    description: 'Hire JavaScript developers from Gatecode Technologies for full stack work, frontend UI, Node.js backends and custom JavaScript apps.',
    url: 'https://www.gatecode.in/expertise/javascript-developers',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Hire Full Stack JavaScript Developers | Gatecode Tech',
    description: 'Hire JavaScript developers from Gatecode Technologies for full stack work, frontend UI, Node.js backends and custom JavaScript apps.',
  },
};

export default function JavaScriptDevelopersExpertiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

