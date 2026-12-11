import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Navbar from '@/components/frontend/Navbar/Navbar';

const Footer = dynamic(() => import('@/components/frontend/Footer/Footer'));
import FloatingWidgets from '@/components/frontend/FloatingWidgets/FloatingWidgets';
import MotionRoot from '@/components/frontend/Motion/MotionRoot';
import PageTransition from '@/components/frontend/Flow/PageTransition';
import { organizationLd } from '@/components/frontend/Flow/page/seo';
import './frontend.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.gatecode.in'),
  title: 'Software Development & IT Services Company in Jaipur | Gatecode',
  description: 'Gatecode Technologies builds websites, apps and business software, and handles BPO, data entry, accounting and digital marketing for businesses across India. Based in Jaipur.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/favicon.png', type: 'image/png' },
    ],
    apple: '/images/favicon.png',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Software Development & IT Services Company in Jaipur | Gatecode',
    description: 'Gatecode Technologies builds websites, apps and business software, and handles BPO, data entry, accounting and digital marketing for businesses across India. Based in Jaipur.',
    url: 'https://www.gatecode.in',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Software Development & IT Services Company in Jaipur | Gatecode',
    description: 'Gatecode Technologies builds websites, apps and business software, and handles BPO, data entry, accounting and digital marketing for businesses across India. Based in Jaipur.',
  },
};

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd()).replace(/</g, '\\u003c') }}
      />
      <Navbar />
      <main id="main-content">
        {children}
      </main>
      <Footer />
      <FloatingWidgets />
      <MotionRoot />
      <PageTransition />
    </div>
  );
}
