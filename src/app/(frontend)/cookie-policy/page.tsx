import type { Metadata } from 'next';
import LegalPage from '@/components/frontend/Flow/page/legal/LegalPage';
import CookieBody, { COOKIE_DATE, COOKIE_LEAD, COOKIE_TOC } from '@/components/frontend/Flow/page/legal/CookieBody';

export const metadata: Metadata = {
  title: 'Cookie Policy | Gatecode Technologies',
  description: 'Read the Cookie Policy for Gatecode Technologies to learn how we use cookies and similar technologies to improve website performance, functionality, and user experience.',
  alternates: {
    canonical: '/cookie-policy',
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" path="/cookie-policy" lead={COOKIE_LEAD} date={COOKIE_DATE} toc={COOKIE_TOC}>
      <CookieBody />
    </LegalPage>
  );
}
