import ExpertisePage from '@/components/frontend/Flow/page/ExpertisePage';
import { getExpertise } from '@/content/expertise';

export default function DigitalMarketerPage() {
  return <ExpertisePage doc={getExpertise('digital-marketer')} />;
}
