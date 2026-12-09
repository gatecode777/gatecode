import ExpertisePage from '@/components/frontend/Flow/page/ExpertisePage';
import { getExpertise } from '@/content/expertise';

export default function WebDevelopersPage() {
  return <ExpertisePage doc={getExpertise('web-developers')} />;
}
