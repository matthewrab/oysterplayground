import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import IntroSplash from '@/components/intro/IntroSplash';
import ThemeProvider from '@/components/theme/ThemeProvider';
import { getSiteSettings } from '@/lib/content';

// Applied before paint to avoid a flash of the wrong theme.
// Dark is the site default; an explicit user choice (footer toggle) wins.
const THEME_BOOT = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

// Decides the intro splash pre-paint (so repeat/reduced-motion visitors never
// see a covering frame or a locked scrollbar): "play" only on the first visit
// of a browser session with motion allowed; otherwise "done". CSS in
// globals.css turns this attribute into the scroll-lock + overlay visibility.
const INTRO_BOOT = `(function(){try{var d=document.documentElement;var r=matchMedia('(prefers-reduced-motion: reduce)').matches;d.dataset.intro=(r||sessionStorage.getItem('introPlayed'))?'done':'play';}catch(e){document.documentElement.dataset.intro='done';}})();`;

const SITE_NAME = 'Oyster Group';
const SITE_DESC =
  'Oyster Group drives narratives and protects reputations when it matters most — a strategic communications, government relations and crisis management firm.';

export const metadata: Metadata = {
  metadataBase: new URL('https://oystergroup.ca'),
  title: {
    default: 'Oyster Group — Canada’s High-Stakes Advisors',
    template: '%s — Oyster Group',
  },
  description: SITE_DESC,
  // Pre-launch: keep the mockup out of search indexes. Remove to go live.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: 'Oyster Group — Canada’s High-Stakes Advisors',
    description: SITE_DESC,
    locale: 'en_CA',
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/logo/oyster-disc.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = getSiteSettings();

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    description: SITE_DESC,
    url: 'https://oystergroup.ca',
    email: settings.general.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '33 Bloor Street East',
      addressLocality: 'Toronto',
      addressRegion: 'ON',
      postalCode: 'M4W 3H1',
      addressCountry: 'CA',
    },
    sameAs: settings.social.map((s) => s.href),
  };

  return (
    <html lang="en-CA" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <IntroSplash />
        <ThemeProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Header nav={settings.primaryNav} />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
