'use client';

import { useState, useSyncExternalStore } from 'react';
import ProjectInquiryModal from '../../LandingPage/ProjectInquiryModal';

const noop = () => () => {};

/** Opens the project-inquiry popup once the page has loaded (same behaviour as before). */
export default function LandingModal() {
  // false while server-rendering and hydrating, true once running in the browser
  const loaded = useSyncExternalStore(noop, () => true, () => false);
  const [closed, setClosed] = useState(false);
  return <ProjectInquiryModal isOpen={loaded && !closed} onClose={() => setClosed(true)} buttonBg="#0fb9b1" />;
}
