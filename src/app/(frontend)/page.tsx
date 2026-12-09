import type { Metadata } from 'next';
import FlowHome from '@/components/frontend/Flow/FlowHome';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Best Software Development Company | It Solutions',
  description: 'Looking for the best software development companies? We provide top-tier IT software development services to scale and transform your business.',
  keywords: [
    'it solution company',
    'best it company',
    'it service company',
    'managed cloud services provider',
    'it solutions services',
    'managed it services for businesses',
    'technology solutions companies',
    'it infrastructure solutions provider'
  ],
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return <FlowHome />;
}
