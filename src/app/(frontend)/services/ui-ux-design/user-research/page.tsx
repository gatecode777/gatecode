import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function UiUxDesignUserResearchPage() {
  return <ServicePage doc={getService('ui-ux-design/user-research')} />;
}
