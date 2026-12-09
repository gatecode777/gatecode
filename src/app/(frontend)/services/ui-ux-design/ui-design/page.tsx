import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function UiUxDesignUiDesignPage() {
  return <ServicePage doc={getService('ui-ux-design/ui-design')} />;
}
