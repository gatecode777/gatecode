import Navbar from '@/components/frontend/Navbar/Navbar';
import Footer from '@/components/frontend/Footer/Footer';
import MotionRoot from '@/components/frontend/Motion/MotionRoot';
import NotFoundFlow from '@/components/frontend/Flow/page/NotFoundFlow';
import './(frontend)/frontend.css';

/** Unmatched URLs anywhere on the site. Same look as the rest of the site. */
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <NotFoundFlow />
      </main>
      <Footer />
      <MotionRoot />
    </>
  );
}
