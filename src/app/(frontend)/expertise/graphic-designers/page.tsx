import ExpertisePage from '@/components/frontend/Flow/page/ExpertisePage';
import { getExpertise } from '@/content/expertise';

export default function GraphicDesignersPage() {
  return <ExpertisePage doc={getExpertise('graphic-designers')} />;
}
