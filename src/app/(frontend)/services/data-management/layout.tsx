import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Integrated Data Management Services | Data Entry Services India',
  description: 'Gatecode Technologies is a top data management company in India. We provide integrated data management services, database management system solutions, data entry services India, and document digitization services.',
  alternates: {
    canonical: '/services/data-management',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Integrated Data Management Services | Data Entry Services India',
    description: 'Gatecode Technologies is a top data management company in India providing integrated data management services, database management system solutions, and data entry services India.',
    url: 'https://www.gatecode.in/services/data-management',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Integrated Data Management Services | Data Entry Services India',
    description: 'Gatecode Technologies is a top data management company in India providing integrated data management services, database management system solutions, and data entry services India.',
  },
};

export default function DataManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
