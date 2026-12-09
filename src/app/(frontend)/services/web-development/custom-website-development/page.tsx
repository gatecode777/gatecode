import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function WebDevelopmentCustomWebsiteDevelopmentPage() {
  return <ServicePage doc={getService('web-development/custom-website-development')} />;
}
