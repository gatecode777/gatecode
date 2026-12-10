import type { Metadata } from 'next';
import SmokeField from '@/components/frontend/Flow/SmokeField';
import '@/components/frontend/Auth/AuthFlow.css';

// Account screens have nothing for search engines.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fe-root auth-flow">
      <div className="auth-flow__field" aria-hidden="true">
        <SmokeField shapes={['vortex']} count={36000} spin={0.05} pitch={-0.7} />
      </div>
      {children}
    </div>
  );
}
