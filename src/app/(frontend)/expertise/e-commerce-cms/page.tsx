import ExpertisePage from '@/components/frontend/Flow/page/ExpertisePage';
import { getExpertise } from '@/content/expertise';

export default function ECommerceCmsPage() {
  return <ExpertisePage doc={getExpertise('e-commerce-cms')} />;
}
