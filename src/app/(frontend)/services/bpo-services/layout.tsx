import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Top BPO Company in India | BPO Services | Gatecode',
  description: 'Gatecode Technologies is among the top BPO companies in India. We provide business process outsourcing services, customer support outsourcing services, and inbound and outbound call center services.',
  alternates: {
    canonical: '/services/bpo-services',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Top BPO Company in India | BPO Services | Gatecode',
    description: 'Gatecode Technologies is among the top BPO companies in India offering business process outsourcing services, customer support outsourcing services, and call center services.',
    url: 'https://www.gatecode.in/services/bpo-services',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Top BPO Company in India | BPO Services | Gatecode',
    description: 'Gatecode Technologies is among the top BPO companies in India offering business process outsourcing services, customer support outsourcing services, and call center services.',
  },
};

export default function BPOServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
