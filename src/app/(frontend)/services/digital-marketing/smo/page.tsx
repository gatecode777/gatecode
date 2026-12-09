import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DigitalMarketingSmoPage() {
  return <ServicePage doc={getService('digital-marketing/smo')} />;
}
