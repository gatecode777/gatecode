import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DigitalMarketingEmailMarketingPage() {
  return <ServicePage doc={getService('digital-marketing/email-marketing')} />;
}
