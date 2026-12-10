import ExpertisePage from '@/components/frontend/Flow/page/ExpertisePage';
import { getExpertise } from '@/content/expertise';

export default function UiUxDesignersPage() {
  return <ExpertisePage doc={getExpertise('ui-ux-designers')} />;
}
