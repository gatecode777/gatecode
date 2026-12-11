import type { Metadata } from 'next';
import FlowHome from '@/components/frontend/Flow/FlowHome';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Software Development & IT Services Company in Jaipur | Gatecode',
  description: 'Gatecode Technologies builds websites, apps and business software, and handles BPO, data entry, accounting and digital marketing for businesses across India. Based in Jaipur.',
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return <FlowHome />;
}
