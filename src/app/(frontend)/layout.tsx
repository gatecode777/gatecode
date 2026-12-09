import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Navbar from '@/components/frontend/Navbar/Navbar';

const Footer = dynamic(() => import('@/components/frontend/Footer/Footer'));
import FloatingWidgets from '@/components/frontend/FloatingWidgets/FloatingWidgets';
import MotionRoot from '@/components/frontend/Motion/MotionRoot';
import './frontend.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.gatecode.in'),
  title: 'Best Software Development Company | It Solutions',
  description: 'Looking for the best software development companies? We provide top-tier IT software development services to scale and transform your business.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/favicon.png', type: 'image/png' },
    ],
    apple: '/images/favicon.png',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Best Software Development Company | It Solutions',
    description: 'Looking for the best software development companies? We provide top-tier IT software development services to scale and transform your business.',
    url: 'https://www.gatecode.in',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Best Software Development Company | It Solutions',
    description: 'Looking for the best software development companies? We provide top-tier IT software development services to scale and transform your business.',
  },
};

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://www.gatecode.in/#organization',
    name: 'Gatecode Technologies Pvt. Ltd.',
    alternateName: 'Gatecode Technologies',
    url: 'https://www.gatecode.in',
    logo: 'https://www.gatecode.in/images/logo.webp',
    image: 'https://www.gatecode.in/images/digitalbg1.webp',
    description: 'Gatecode Technologies is a premier Web & Custom Software Development Company in Jaipur, India providing software engineering and digital solutions.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jaipur',
      addressRegion: 'Rajasthan',
      addressCountry: 'India',
    },
    priceRange: '$$',
    sameAs: [
      'https://gatecode.hashnode.dev',
      'https://medium.com',
    ],
  };

  return (
    <div className="">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Navbar />
      <main id="main-content">
        {children}
      </main>
      <Footer />
      <FloatingWidgets />
      <MotionRoot />
    </div>
  );
}
