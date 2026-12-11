import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accounting and Bookkeeping Services | Accounting Firm in India',
  description: 'Gatecode Technologies is a leading accounting services company in India. We provide outsourced accounting and bookkeeping services, GST filing, payroll management services, and financial solutions.',
  alternates: {
    canonical: '/services/accounting',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Accounting and Bookkeeping Services | Accounting Firm in India',
    description: 'Gatecode Technologies is a leading accounting services company in India providing outsourced accounting and bookkeeping services, GST filing, and payroll management services.',
    url: 'https://www.gatecode.in/services/accounting',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Accounting and Bookkeeping Services | Accounting Firm in India',
    description: 'Gatecode Technologies is a leading accounting services company in India providing outsourced accounting and bookkeeping services, GST filing, and payroll management services.',
  },
};

export default function AccountingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
