import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function WebDevelopmentCmsWebsiteDevelopmentPage() {
  return <ServicePage doc={getService('web-development/cms-website-development')} />;
}
