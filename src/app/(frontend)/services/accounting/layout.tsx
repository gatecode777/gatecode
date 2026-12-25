import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accounting and Bookkeeping Services | Accounting Firm in India',
  description: 'Outsourced accounting and bookkeeping, GST filing, payroll management and financial solutions from Gatecode Technologies in India.',
  alternates: {
    canonical: '/services/accounting',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Accounting and Bookkeeping Services | Accounting Firm in India',
    description: 'Outsourced accounting and bookkeeping, GST filing, payroll management and financial solutions from Gatecode Technologies in India.',
    url: 'https://www.gatecode.in/services/accounting',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Accounting and Bookkeeping Services | Accounting Firm in India',
    description: 'Outsourced accounting and bookkeeping, GST filing, payroll management and financial solutions from Gatecode Technologies in India.',
  },
};

export default function AccountingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
