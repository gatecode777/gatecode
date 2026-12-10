import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/app-development' },
  title: 'Mobile Apps Development | Gatecode Technologies',
  description: 'Custom mobile apps for iOS and Android.',
};

export default function MobileAppsRoutePage() {
  return <LandingFlow doc={LANDING.app} path="/app-development" name="App Development" />;
}
