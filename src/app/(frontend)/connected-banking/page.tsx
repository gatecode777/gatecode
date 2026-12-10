import type { Metadata } from 'next';
import LandingFlow from '@/components/frontend/Flow/page/LandingFlow';
import { LANDING } from '@/content/landing';

export const metadata: Metadata = {
  alternates: { canonical: '/technology-banking' },
  title: 'Connected Banking Solutions | Gatecode Technologies',
  description:
    'End-to-end connected banking technology — UPI, NACH, IMPS integrations, digital KYC, and custom fintech platforms built for Indian banks and NBFCs.',
  keywords: [
    'connected banking solutions',
    'banking API integration India',
    'UPI payment integration',
    'NACH automation',
    'digital banking platform',
    'NBFC software',
  ],
};

export default function ConnectedBankingPage() {
  return <LandingFlow doc={LANDING.banking} path="/technology-banking" name="Technology Banking" />;
}
