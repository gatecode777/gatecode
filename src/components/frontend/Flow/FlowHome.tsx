import dynamic from 'next/dynamic';
import FlowChrome from './FlowChrome';
import FlowIntro from './FlowIntro';
import FlowHero from './FlowHero';
import FlowManifesto from './FlowManifesto';
import FlowClients from './FlowClients';
import FlowServices from './FlowServices';
import FlowStats from './FlowStats';
import FlowCapabilities from './FlowCapabilities';
import FlowProcess from './FlowProcess';
import FlowAbout from './FlowAbout';

// Client islands further down the page (still server-rendered).
const FlowWork = dynamic(() => import('./FlowWork'));
const FlowContact = dynamic(() => import('./FlowContact'));

/**
 * The homepage as one continuous passage: a single fixed canvas changes tone
 * between ink and paper while chapters flow into each other — no hard
 * section edges, no page breaks.
 */
export default function FlowHome() {
  return (
    <div className="flow" data-tone="ink">
      <FlowChrome />
      <FlowIntro />
      <FlowHero />
      <FlowManifesto />
      <FlowClients />
      <FlowServices />
      <FlowStats />
      <FlowCapabilities />
      <FlowWork />
      <FlowProcess />
      <FlowAbout />
      <FlowContact />
    </div>
  );
}
