import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function GraphicDesignLogoDesignPage() {
  return <ServicePage doc={getService('graphic-design/logo-design')} />;
}
