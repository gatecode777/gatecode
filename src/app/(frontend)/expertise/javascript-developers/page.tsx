import ExpertisePage from '@/components/frontend/Flow/page/ExpertisePage';
import { getExpertise } from '@/content/expertise';

export default function JavascriptDevelopersPage() {
  return <ExpertisePage doc={getExpertise('javascript-developers')} />;
}
