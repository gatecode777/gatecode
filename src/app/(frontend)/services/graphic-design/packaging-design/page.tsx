import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function GraphicDesignPackagingDesignPage() {
  return <ServicePage doc={getService('graphic-design/packaging-design')} />;
}
