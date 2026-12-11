import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/technology-banking' },
  title: 'Technology & Connected Banking Services | Gatecode Technologies',
  description:
    'Custom core banking systems, digital lending platforms, UPI/NACH API integrations, and RBI-compliant fintech solutions for banks, NBFCs, and cooperative societies across India.',
};

export default function TechBankingPage() {
  return <LandingFlow doc={LANDING.banking} path="/technology-banking" name="Technology Banking" />;
}
