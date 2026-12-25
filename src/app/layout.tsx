import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/castoro-titling";
import "@fontsource-variable/roboto-flex";
import "@fontsource-variable/inter";
import "@fontsource-variable/arimo";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gatecode Technologies",
  description: "Empowering businesses with technology driven solutions.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/favicon.png", type: "image/png" },
    ],
    apple: "/images/favicon.png",
  },
};

// Runs before first paint: flags JS-driven motion (so reveal states never flash),
// skips the intro on repeat visits, and falls back to static content if the
// motion layer has not booted within a few seconds.
const motionBootScript = `(function(){try{var d=document.documentElement;d.classList.add('gc-js');if(location.pathname==='/'){d.setAttribute('data-flow-tone','ink')}var s=window.sessionStorage;if(location.pathname!=='/'||(s&&s.getItem('gc-intro'))){d.classList.add('gc-seen')}else if(s){s.setItem('gc-intro','1')}if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('gc-seen')}setTimeout(function(){if(!window.__gcMotion){d.classList.add('gc-fallback')}},4000)}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      </head>
      <body suppressHydrationWarning>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-W2K68Y59QF"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-W2K68Y59QF');
          `}
        </Script>

        {children}
      </body>
    </html>
  );
}
