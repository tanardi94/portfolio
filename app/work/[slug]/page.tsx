import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import WorkView from '../../components/WorkView';
import { getNextWork, getWork, site, works } from '../../data/site';

type PageProps = {
  params: Promise<{ slug: string }>;
};

const contextTitles: Record<string, string> = {
  'top-up': 'More than a checkout.',
  saweria: 'Production on one side, platform and live tools on the other.',
  'web-publishers': 'The publisher side of IDN.',
  jagel: 'Features that cannot wait.',
};

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};

  const path = `/work/${work.slug}`;
  const title = work.seoTitle;

  return {
    title,
    description: work.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      locale: 'en_US',
      url: `${site.url}${path}`,
      siteName: site.name,
      title: `${title} | Rahardian Dewa Bimantara`,
      description: work.seoDescription,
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
      title: `${title} | Rahardian Dewa Bimantara`,
      description: work.seoDescription,
      images: ['/og-image.png'],
    },
  };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const next = getNextWork(work.slug);
  const siblings = works.filter(
    (item) => item.company === work.company && item.slug !== work.slug
  );

  return (
    <WorkView
      work={work}
      next={next}
      contextTitle={contextTitles[work.slug] ?? 'The context.'}
      siblings={siblings}
    />
  );
}
