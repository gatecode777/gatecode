import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/website-development' },
  title: 'Web Design & Development Agency | Gatecode Technologies',
  description: 'We build fast, high-converting custom websites, e-commerce storefronts, and web platforms tailored for business growth.',
  keywords: [
    'web design agency',
    'custom website development',
    'e-commerce web development',
    'website redesign',
    'landing page design',
    'Core Web Vitals optimization'
  ],
};

export default function WebsiteDevelopmentPage() {
  return <LandingFlow doc={LANDING.web} path="/website-development" name="Website Development" />;
}
