import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Top BPO Company in India | BPO Services | Gatecode',
  description: 'BPO company in India for business process outsourcing, customer support and inbound and outbound call center services from Gatecode Technologies.',
  alternates: {
    canonical: '/services/bpo-services',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Top BPO Company in India | BPO Services | Gatecode',
    description: 'BPO company in India for business process outsourcing, customer support and inbound and outbound call center services from Gatecode Technologies.',
    url: 'https://www.gatecode.in/services/bpo-services',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Top BPO Company in India | BPO Services | Gatecode',
    description: 'BPO company in India for business process outsourcing, customer support and inbound and outbound call center services from Gatecode Technologies.',
  },
};

export default function BPOServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
