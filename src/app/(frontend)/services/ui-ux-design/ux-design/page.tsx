import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function UiUxDesignUxDesignPage() {
  return <ServicePage doc={getService('ui-ux-design/ux-design')} />;
}
