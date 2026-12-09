import type { Metadata } from 'next';
import LegalPage from '@/components/frontend/Flow/page/legal/LegalPage';
import TermsBody, { TERMS_DATE, TERMS_LEAD, TERMS_TOC } from '@/components/frontend/Flow/page/legal/TermsBody';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Gatecode Technologies',
  description: 'Read the Terms and Conditions for using the Gatecode Technologies website and our professional services, including IT, BPO, digital marketing, and accounting.',
  keywords: [
    'Gatecode Technologies',
    'Terms and Conditions',
    'acceptance of terms',
    'intellectual property',
    'limitation of liability',
    'IT services terms',
    'BPO terms of service',
    'website usage terms'
  ],
  alternates: {
    canonical: '/terms-and-conditions',
  },
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms-and-conditions" lead={TERMS_LEAD} date={TERMS_DATE} toc={TERMS_TOC}>
      <TermsBody />
    </LegalPage>
  );
}
