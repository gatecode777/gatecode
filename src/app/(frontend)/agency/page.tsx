import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/website-development' },
  title: 'Web Development Agency | Custom Websites & E-Commerce',
  description: 'High-speed custom websites, e-commerce storefronts, and conversion-focused web platforms.',
};

export default function AgencyPage() {
  return <LandingFlow doc={LANDING.web} path="/website-development" name="Website Development" />;
}
