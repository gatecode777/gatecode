import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/custom-software' },
  title: 'Custom Software Development | Gatecode Technologies',
  description: 'Custom CRM and business software solutions.',
};

export default function CustomSoftwareRoutePage() {
  return <LandingFlow doc={LANDING.crm} path="/custom-software" name="Custom Software" />;
}
