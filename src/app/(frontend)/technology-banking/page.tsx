import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/technology-banking' },
  title: 'Technology & Connected Banking Services | Gatecode Technologies',
  description:
    'Core banking, digital lending, UPI/NACH API integrations and RBI-compliant fintech solutions for banks, NBFCs and cooperative societies in India.',
};

export default function TechBankingPage() {
  return <LandingFlow doc={LANDING.banking} path="/technology-banking" name="Technology Banking" />;
}
