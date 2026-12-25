import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import SmoothAnchors from './components/SmoothAnchors';
import { THEME_STORAGE_KEY, ThemeProvider } from './components/ThemeProvider';
import { site } from './data/site';

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

// Runs before first paint so a stored or system dark preference never flashes
// the light palette. Keep in sync with ThemeProvider.
const themeScript = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var p=localStorage.getItem(k);if(p!=="light"&&p!=="dark"&&p!=="system")p="system";var d=p==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p;var e=document.documentElement;e.dataset.theme=d;e.style.colorScheme=d;}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Rahardian Dewa Bimantara | Senior Software Engineer, Backend',
    template: '%s | Rahardian Dewa Bimantara',
  },
  description: site.description,
  keywords: [
    'Rahardian Dewa Bimantara',
    'Senior Software Engineer',
    'Backend Engineer',
    'Backend',
    'Applied AI',
    'AI-powered content tools',
    'AI-assisted workflows',
    'Automation',
    'Payments',
    'Transaction Systems',
    'API Development',
    'Python',
    'TypeScript',
    'Go',
    'AWS',
    'PostgreSQL',
    'CMS',
    'Web Publishing',
    'Full-Time Software Engineer',
    'Remote Software Engineer',
    'Freelance Software Engineer',
    'International Software Engineer',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    siteName: site.name,
    title: 'Rahardian Dewa Bimantara | Senior Software Engineer, Backend',
    description: site.description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rahardian Dewa Bimantara, Senior Software Engineer, Backend. Backend systems, documented.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rahardian Dewa Bimantara | Senior Software Engineer, Backend',
    description: site.description,
    images: ['/og-image.png'],
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  image: `${site.url}/og-image.png`,
  jobTitle: 'Senior Software Engineer, Backend',
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surabaya',
    addressCountry: 'ID',
  },
  sameAs: [site.github, site.linkedin],
  knowsAbout: [
    'Backend engineering',
    'Applied AI',
    'AI-powered content tools',
    'AI-assisted workflows',
    'Automation',
    'Payment systems',
    'Transaction workflows',
    'API design',
    'Content management systems',
    'Python',
    'TypeScript',
    'Go',
    'AWS',
    'PostgreSQL',
    'MySQL',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f4f4f1" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0f1216" />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-sm focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <SmoothAnchors />
          <Header />
          <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
