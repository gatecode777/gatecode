import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { CompanyFacts, CostTimeline, TechStack, Trends } from '@/components/frontend/Flow/page/SoftwareExtras';
import { getSoftwareDevFaqs } from '@/components/frontend/SoftwareDevelopment/content';
import { getService } from '@/content/services';

export default function SoftwareDevelopmentPage() {
  return (
    <ServicePage
      doc={getService('software-development')}
      faqs={getSoftwareDevFaqs()}
      extra={[
        (p) => <TechStack key="tech" {...p} />,
        (p) => <CostTimeline key="cost" {...p} />,
        (p) => <Trends key="trends" {...p} />,
        (p) => <CompanyFacts key="company" {...p} />,
      ]}
    />
  );
}
