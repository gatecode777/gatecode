import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function GraphicDesignBrandIdentityPage() {
  return <ServicePage doc={getService('graphic-design/brand-identity')} />;
}
