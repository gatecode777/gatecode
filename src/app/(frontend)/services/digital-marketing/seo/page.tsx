import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DigitalMarketingSeoPage() {
  return <ServicePage doc={getService('digital-marketing/seo')} />;
}
