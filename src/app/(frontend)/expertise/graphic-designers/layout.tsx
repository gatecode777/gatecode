import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hire Dedicated Graphic Designers in India | Gatecode',
  description: 'Hire graphic designers from Gatecode Technologies, a creative design agency in India for logos, branding, social media and custom design work.',
  alternates: {
    canonical: 'https://www.gatecode.in/expertise/graphic-designers',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Hire Dedicated Graphic Designers in India | Gatecode',
    description: 'Hire graphic designers from Gatecode Technologies, a creative design agency in India for logos, branding, social media and custom design work.',
    url: 'https://www.gatecode.in/expertise/graphic-designers',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Hire Dedicated Graphic Designers in India | Gatecode',
    description: 'Hire graphic designers from Gatecode Technologies, a creative design agency in India for logos, branding, social media and custom design work.',
  },
};

export default function GraphicDesignersExpertiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

