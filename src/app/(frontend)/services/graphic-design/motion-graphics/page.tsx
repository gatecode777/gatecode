import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function GraphicDesignMotionGraphicsPage() {
  return <ServicePage doc={getService('graphic-design/motion-graphics')} />;
}
