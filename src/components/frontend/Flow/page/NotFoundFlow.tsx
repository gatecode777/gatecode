import { FlowChrome, PageHero } from './kit';

/** 404 page in the flow theme. */
export default function NotFoundFlow() {
  return (
    <div className="flow flow--page" data-tone="ink">
      <FlowChrome />
      <PageHero
        variant="center"
        shape="vortex"
        crumbs={[{ name: 'Home', href: '/' }]}
        eyebrow="Error 404"
        title="Page not found"
        lead="The page you are looking for has moved or no longer exists. Try one of these instead, or tell us what you were looking for."
        primary={{ label: 'Back to home', href: '/' }}
        secondary={{ label: 'Contact us', href: '/contact' }}
        included={{
          title: 'Popular pages',
          items: [
            { label: 'Services', href: '/services' },
            { label: 'Software development', href: '/services/software-development' },
            { label: 'Web development', href: '/services/web-development' },
            { label: 'Mobile apps', href: '/services/mobile-app-development' },
            { label: 'Digital marketing', href: '/services/digital-marketing' },
            { label: 'Case studies', href: '/case-study' },
            { label: 'Blog', href: '/blog' },
            { label: 'About', href: '/about' },
          ],
        }}
      />
    </div>
  );
}
