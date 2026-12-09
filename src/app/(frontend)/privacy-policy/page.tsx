import type { Metadata } from 'next';
import LegalPage from '@/components/frontend/Flow/page/legal/LegalPage';
import PrivacyBody, { PRIVACY_DATE, PRIVACY_LEAD, PRIVACY_TOC } from '@/components/frontend/Flow/page/legal/PrivacyBody';

export const metadata: Metadata = {
  title: 'Privacy Policy | Gatecode Technologies',
  description: 'Read the Privacy Policy for Gatecode Technologies to understand how we collect, use, and safeguard your personal information when using our website and services.',
  keywords: [
    'Gatecode Technologies',
    'Privacy Policy',
    'personal information',
    'data protection',
    'information security',
    'privacy terms',
    'user privacy',
    'trusted third-party services'
  ],
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" lead={PRIVACY_LEAD} date={PRIVACY_DATE} toc={PRIVACY_TOC}>
      <PrivacyBody />
    </LegalPage>
  );
}
