import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function WebDevelopmentPage() {
  return <ServicePage doc={getService('web-development')} />;
}
