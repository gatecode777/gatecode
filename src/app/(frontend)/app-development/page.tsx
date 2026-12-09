import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/app-development' },
  title: 'Mobile App Development Agency | iOS & Android Apps',
  description: 'Custom native iOS, Android, and React Native / Flutter mobile applications engineered for high performance and scale.',
};

export default function AppDevelopmentRoutePage() {
  return <LandingFlow doc={LANDING.app} path="/app-development" name="App Development" />;
}
