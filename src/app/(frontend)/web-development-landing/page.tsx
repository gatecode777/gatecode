import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/website-development' },
  title: 'Web Development Landing | Gatecode Technologies',
  description: 'Custom web development agency landing page.',
};

export default function WebDevelopmentLandingPage() {
  return <LandingFlow doc={LANDING.web} path="/website-development" name="Website Development" />;
}
