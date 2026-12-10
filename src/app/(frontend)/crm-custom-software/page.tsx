import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/crm-custom-software' },
  title: 'Custom CRM & Software Engineering | Gatecode Technologies',
  description: 'Tailored CRM systems, ERP business portals, and custom enterprise software automation engines.',
};

export default function CrmCustomSoftwareRoutePage() {
  return <LandingFlow doc={LANDING.crm} path="/crm-custom-software" name="Custom CRM Software" />;
}
