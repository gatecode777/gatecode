import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'E-Commerce & CMS Web Development Company | Gatecode',
  description: 'E-commerce and CMS website development in India, with dedicated Shopify, WooCommerce and Magento developers from Gatecode Technologies.',
  alternates: {
    canonical: 'https://www.gatecode.in/expertise/e-commerce-cms',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'E-Commerce & CMS Web Development Company | Gatecode',
    description: 'E-commerce and CMS website development in India, with dedicated Shopify, WooCommerce and Magento developers from Gatecode Technologies.',
    url: 'https://www.gatecode.in/expertise/e-commerce-cms',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'E-Commerce & CMS Web Development Company | Gatecode',
    description: 'E-commerce and CMS website development in India, with dedicated Shopify, WooCommerce and Magento developers from Gatecode Technologies.',
  },
};

export default function ECommerceCMSExpertiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

