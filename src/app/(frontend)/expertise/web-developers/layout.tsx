import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hire Dedicated Web Developers | Full Stack Web Developer Team',
  description: 'Hire dedicated web developers in India from Gatecode Technologies. As a top web development company in India, we provide hire full stack web developer, front end, back end, and custom web app developers.',
  alternates: {
    canonical: '/expertise/web-developers',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Hire Dedicated Web Developers | Full Stack Web Developer Team',
    description: 'Hire dedicated web developers in India from Gatecode Technologies. Top web development agency offering full stack, front end, back end, and custom web app developers.',
    url: 'https://www.gatecode.in/expertise/web-developers',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Hire Dedicated Web Developers | Full Stack Web Developer Team',
    description: 'Hire dedicated web developers in India from Gatecode Technologies. Top web development agency offering full stack, front end, back end, and custom web app developers.',
  },
};

export default function WebDevelopersExpertiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
