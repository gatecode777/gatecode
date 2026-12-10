import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function GraphicDesignSocialMediaDesignPage() {
  return <ServicePage doc={getService('graphic-design/social-media-design')} />;
}
