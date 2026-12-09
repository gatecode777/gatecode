import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function MobileAppDevelopmentPage() {
  return <ServicePage doc={getService('mobile-app-development')} />;
}
