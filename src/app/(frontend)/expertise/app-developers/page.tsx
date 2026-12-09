import ExpertisePage from '@/components/frontend/Flow/page/ExpertisePage';
import { getExpertise } from '@/content/expertise';

export default function AppDevelopersPage() {
  return <ExpertisePage doc={getExpertise('app-developers')} />;
}
