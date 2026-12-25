import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Integrated Data Management Services | Data Entry Services India',
  description: 'Data management company in India: integrated data management, database solutions, data entry and document digitization by Gatecode Technologies.',
  alternates: {
    canonical: '/services/data-management',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Integrated Data Management Services | Data Entry Services India',
    description: 'Data management company in India: integrated data management, database solutions, data entry and document digitization by Gatecode Technologies.',
    url: 'https://www.gatecode.in/services/data-management',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Integrated Data Management Services | Data Entry Services India',
    description: 'Data management company in India: integrated data management, database solutions, data entry and document digitization by Gatecode Technologies.',
  },
};

export default function DataManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
