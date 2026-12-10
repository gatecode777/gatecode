import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function SoftwareDevelopmentScalableSolutionsPage() {
  return <ServicePage doc={getService('software-development/scalable-solutions')} />;
}
