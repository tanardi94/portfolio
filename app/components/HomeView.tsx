import Link from 'next/link';
import ContactCta from './ContactCta';
import { capabilities, site, stackGroups, workGroups } from '../data/site';

const coverFacts = [
  { label: 'Based', value: site.location },
  { label: 'Experience', value: '7+ years delivering backend services, APIs & AI tools' },
  { label: 'Current', value: 'Senior Software Engineer at IDN' },
  { label: 'Focus', value: 'Backend, applied AI & automated systems' },
  { label: 'Availability', value: site.availabilityShort },
];

export default function HomeView() {
  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="wrap pb-16 pt-8 md:pb-24 md:pt-14 lg:pb-28 lg:pt-16">
          <div className="flex items-center justify-between gap-4 border-b border-ink pb-4">
            <p className="mono-label text-accent-ink">Dossier / 2026</p>
            <p className="mono-label hidden text-muted sm:block">
              Surabaya, Indonesia · GMT+7
            </p>
          </div>

          <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-20">
            <div className="lg:col-span-8">
              <p className="mono-label text-muted">{site.role}</p>
              <h1 className="display mt-5 text-[clamp(2.8rem,7.4vw,7.2rem)]">
                Backend systems, <span className="text-accent">documented.</span>
              </h1>
              <p className="mt-8 max-w-[42rem] text-[1.1rem] leading-[1.58] tracking-[-0.015em] text-muted md:text-[1.2rem]">
                Senior Software Engineer with 7+ years of experience delivering backend services,
                APIs and digital products. My work spans streamer monetization, web publishing,
                payment and provider integrations, cloud services and production operations.
              </p>
              <p className="mt-4 max-w-[42rem] text-[1.1rem] leading-[1.58] tracking-[-0.015em] text-muted md:text-[1.2rem]">
                Alongside backend, I focus on <span className="font-medium text-ink">applied AI and
                automated systems</span>: AI tools for generating and summarizing articles,
                AI-powered content features and AI-assisted workflows for day-to-day engineering.
                I have also built a game top-up system that supported billions of Indonesian
                rupiah in annual GMV.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#work" className="btn btn-primary">
                  Open the dossiers
                  <span className="btn-arrow" aria-hidden="true">
                    ↓
                  </span>
                </a>
                <a
                  href={site.resume}
                  download="Rahardian_Dewa_Bimantara_Backend.pdf"
                  className="btn btn-secondary"
                >
                  Download CV
                  <span className="btn-arrow" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>

              <p className="mt-6 inline-flex items-center gap-2.5 font-mono-ui text-[12px] leading-none text-ink">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#2f7d5b] opacity-30" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2f7d5b]" />
                </span>
                {site.availability}
              </p>
            </div>

            <aside aria-label="Cover sheet" className="lg:col-span-4 lg:justify-self-end">
              <div className="w-full max-w-[26rem] border-t-2 border-ink pt-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="mono-label text-muted">Cover sheet / 001</p>
                  <p className="mono-label text-accent-ink">Open</p>
                </div>
                <p className="mt-6 text-[1.55rem] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
                  {site.name}
                </p>
                <p className="mt-2 text-[0.98rem] font-medium leading-snug text-accent-ink">
                  {site.role}
                </p>
                <dl className="mt-6 border-t border-line">
                  {coverFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line py-3"
                    >
                      <dt className="mono-label pt-0.5 text-[10px] text-muted">
                        {fact.label}
                      </dt>
                      <dd className="text-[0.92rem] leading-snug text-ink">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>

          <dl className="mt-16 grid grid-cols-1 border-t border-ink sm:grid-cols-3 md:mt-24">
            <div className="flex flex-col gap-2 border-b border-line py-6 sm:border-b-0 sm:border-r sm:pr-6">
              <dt className="mono-label text-muted">Experience</dt>
              <dd className="text-[1.9rem] font-semibold leading-none tracking-[-0.045em] text-ink md:text-[2.2rem]">
                7+ years
              </dd>
              <dd className="text-sm leading-snug text-muted">
                delivering backend services, APIs and AI content tools
              </dd>
            </div>
            <div className="flex flex-col gap-2 border-b border-line py-6 sm:border-b-0 sm:border-r sm:px-6">
              <dt className="mono-label text-muted">Impact</dt>
              <dd className="text-[1.9rem] font-semibold leading-none tracking-[-0.045em] text-ink md:text-[2.2rem]">
                Billions of rupiah
              </dd>
              <dd className="text-sm leading-snug text-muted">
                in annual GMV supported by the top-up feature
              </dd>
            </div>
            <div className="flex flex-col gap-2 py-6 sm:px-6 sm:pr-0">
              <dt className="mono-label text-muted">Record</dt>
              <dd className="text-[1.9rem] font-semibold leading-none tracking-[-0.045em] text-ink md:text-[2.2rem]">
                Four files
              </dd>
              <dd className="text-sm leading-snug text-muted">
                from two roles: IDN and Jagel
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="work" className="border-b border-line py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mono-label text-accent-ink">Selected dossiers / 01</p>
              <h2 className="display mt-4 text-[clamp(2.5rem,5.6vw,5.4rem)]">
                The record, in four files.
              </h2>
            </div>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-muted lg:col-span-4 lg:justify-self-end">
              Three files belong to the same IDN role (game top-up, Saweria and web publishers)
              and one to Jagel. Each states the constraint, the decision, the system and the
              outcome.
            </p>
          </div>

          <div className="mt-12 md:mt-16">
            {workGroups.map((group, groupIndex) => {
              const headingId = `role-${group.company.toLowerCase()}`;
              return (
                <section
                  key={group.company}
                  aria-labelledby={headingId}
                  className="border-t border-ink pt-7 first:pt-8 md:pt-9"
                >
                  <div className="grid gap-3 md:grid-cols-12 md:items-end md:gap-6">
                    <div className="md:col-span-7">
                      <p className="mono-label text-accent-ink">Role / 0{groupIndex + 1}</p>
                      <h3
                        id={headingId}
                        className="mt-2 text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
                      >
                        {group.company}
                      </h3>
                    </div>
                    <div className="md:col-span-5 md:text-right">
                      <p className="text-[0.98rem] font-medium text-ink">{group.role}</p>
                      <p className="mt-1 font-mono-ui text-[12px] leading-relaxed text-muted">
                        {group.period} · {group.location} · {group.works.length}{' '}
                        {group.works.length === 1 ? 'file' : 'files'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-line">
                    {group.works.map((work) => (
                      <article
                        key={work.slug}
                        className="border-b border-line py-8 last:border-b md:py-10"
                      >
                        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
                          <div className="lg:col-span-4">
                            <p className="mono-label text-accent-ink">File / {work.index}</p>
                            <h4 className="mt-4 text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold leading-[1.04] tracking-[-0.045em]">
                              <Link
                                href={`/work/${work.slug}`}
                                className="text-ink transition-colors duration-300 hover:text-accent-ink"
                              >
                                {work.title}
                              </Link>
                            </h4>
                            <p className="mt-3 font-mono-ui text-[12px] leading-relaxed text-muted">
                              {work.domain}
                            </p>
                          </div>

                          <div className="lg:col-span-8">
                            <p className="max-w-[42rem] text-[1.12rem] leading-[1.52] tracking-[-0.015em] text-ink md:text-[1.2rem]">
                              {work.summary}
                            </p>

                            <dl className="mt-7 grid gap-px border border-ink bg-ink md:grid-cols-2">
                              <div className="bg-paper p-5 md:p-6">
                                <dt className="mono-label text-[10px] text-muted">Constraint</dt>
                                <dd className="mt-3 text-[0.95rem] leading-[1.6] text-ink">
                                  {work.dossier.constraint}
                                </dd>
                              </div>
                              <div className="bg-paper p-5 md:p-6">
                                <dt className="mono-label text-[10px] text-accent-ink">Decision</dt>
                                <dd className="mt-3 text-[0.95rem] leading-[1.6] text-ink">
                                  {work.dossier.decision}
                                </dd>
                              </div>
                            </dl>

                            <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                              <p className="max-w-[27rem] text-[0.88rem] leading-relaxed text-muted">
                                <span className="font-medium text-ink">Outcome:</span> {work.outcome}
                              </p>
                              <Link
                                href={`/work/${work.slug}`}
                                className="group inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent-ink hover:decoration-accent-ink"
                              >
                                Open dossier
                                <span
                                  aria-hidden="true"
                                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                                >
                                  →
                                </span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="mono-label text-accent-ink">Practice / 02</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,4.6vw,4.4rem)]">
              What I take on.
            </h2>
            <p className="mt-6 max-w-[20rem] text-[0.98rem] leading-relaxed text-muted">
              Four areas where the work has shipped, from backend and AI tooling to the
              production edge.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="border-t border-ink">
              {capabilities.map((item) => (
                <li
                  key={item.index}
                  className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-b border-line py-6 md:grid-cols-[3.5rem_1fr_1.1fr] md:gap-6"
                >
                  <span className="mono-label pt-1 text-accent-ink">{item.index}</span>
                  <h3 className="text-[1.2rem] font-semibold leading-tight tracking-[-0.025em]">
                    {item.title}
                  </h3>
                  <p className="col-start-2 text-[0.94rem] leading-relaxed text-muted md:col-start-auto">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-10 grid gap-9 sm:grid-cols-2">
              <div>
                <p className="mono-label text-muted">Working stack</p>
                <div className="mt-4 space-y-3">
                  {stackGroups.map((group) => (
                    <p key={group.label} className="text-[0.9rem] leading-relaxed text-muted">
                      <span className="font-medium text-ink">{group.label}: </span>
                      {group.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>
              <div>
                <p className="mono-label text-muted">Next</p>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-ink">
                  More context on the About page, or open a file for the full record.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <Link
                    href="/about"
                    className="group inline-flex min-h-11 items-center gap-2 text-[0.94rem] font-semibold text-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent-ink hover:decoration-accent-ink"
                  >
                    About
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                  <a
                    href={site.resume}
                    download="Rahardian_Dewa_Bimantara_Backend.pdf"
                    className="group inline-flex min-h-11 items-center gap-2 text-[0.94rem] font-semibold text-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent-ink hover:decoration-accent-ink"
                  >
                    CV
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
                    >
                      ↓
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
