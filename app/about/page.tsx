import type { Metadata } from 'next';
import AboutView from '../components/AboutView';
import { site } from '../data/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Senior Software Engineer in Surabaya, Indonesia, with 7+ years delivering backend services, APIs and AI-powered content tools.',
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: `${site.url}/about`,
    siteName: site.name,
    title: 'About | Rahardian Dewa Bimantara',
    description:
      'Senior Software Engineer with 7+ years delivering backend services, APIs and AI-powered content tools. Open to full-time roles, remote or onsite, worldwide.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rahardian Dewa Bimantara, Senior Software Engineer, Backend',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Rahardian Dewa Bimantara',
    description:
      'Senior Software Engineer with 7+ years delivering backend services, APIs and AI-powered content tools.',
    images: ['/og-image.png'],
  },
};

export default function AboutPage() {
  return <AboutView />;
}
