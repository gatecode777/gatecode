import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function MobileAppDevelopmentAndroidDevelopmentPage() {
  return <ServicePage doc={getService('mobile-app-development/android-development')} />;
}
