import Link from 'next/link';
import ContactCta from './ContactCta';
import {
  certifications,
  earlierExperience,
  education,
  experience,
  selectedProjects,
  site,
} from '../data/site';

const profileFacts = [
  { label: 'Role', value: site.role },
  { label: 'Base', value: `${site.location} · ${site.timezone}` },
  { label: 'Current', value: 'Senior Software Engineer at IDN' },
  { label: 'Focus', value: 'Backend, applied AI & automated systems' },
  { label: 'Status', value: site.availability },
];

export default function AboutView() {
  return (
    <>
      <section className="border-b border-line pb-16 pt-5 md:pb-24 md:pt-7">
        <div className="wrap">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
            <Link
              href="/"
              className="group inline-flex min-h-10 items-center gap-2 text-[0.9rem] font-medium text-ink"
            >
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:-translate-x-1"
              >
                ←
              </span>
              <span className="underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:underline group-hover:decoration-ink">
                Home
              </span>
            </Link>
            <p className="mono-label text-muted">Dossier / Profile</p>
          </div>

          <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-16">
            <div className="lg:col-span-8">
              <p className="mono-label text-accent-ink">{site.role}</p>
              <h1 className="display mt-4 text-[clamp(2.8rem,6.4vw,6.6rem)]">
                Rahardian Dewa Bimantara.
              </h1>
              <p className="mt-7 max-w-[37rem] text-[1.3rem] font-medium leading-[1.3] tracking-[-0.03em] text-ink md:text-[1.55rem]">
                I build the parts that have to work.
              </p>
              <p className="mt-6 max-w-[42rem] text-[1.08rem] leading-[1.6] tracking-[-0.012em] text-muted md:text-[1.16rem]">
                I&apos;m a Senior Software Engineer based in Surabaya, Indonesia. For 7+ years,
                I&apos;ve delivered backend services, APIs and digital products, with hands-on
                work across streamer monetization, web publishing, payment and provider
                integrations, cloud services and production operations.
              </p>
              <p className="mt-4 max-w-[42rem] text-[1.08rem] leading-[1.6] tracking-[-0.012em] text-muted md:text-[1.16rem]">
                My backend toolkit centres on Python (Flask, FastAPI), TypeScript (NestJS),
                PostgreSQL and MySQL. Alongside backend, I focus on applied AI and automated
                systems: I&apos;ve built AI tools for generating and summarizing articles for
                web publisher brands, ship AI-powered content features and apply AI-assisted
                workflows in day-to-day engineering. I&apos;m open to full-time software
                engineering roles, remote or onsite, including international roles, and
                freelance work is welcome.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={site.resume}
                  download="Rahardian_Dewa_Bimantara_Backend.pdf"
                  className="btn btn-primary"
                >
                  Download CV
                  <span className="btn-arrow" aria-hidden="true">
                    ↓
                  </span>
                </a>
                <a href={`mailto:${site.email}`} className="btn btn-secondary">
                  Email me
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            <aside aria-label="Profile summary" className="lg:col-span-4 lg:justify-self-end">
              <div className="w-full max-w-[26rem] border-t-2 border-ink pt-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="mono-label text-muted">Profile / 2026</p>
                  <p className="mono-label text-accent-ink">Open to roles</p>
                </div>
                <p className="mt-6 text-[3.6rem] font-semibold leading-none tracking-[-0.06em] text-ink">
                  RD
                </p>
                <dl className="mt-7 border-t border-line">
                  {profileFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-line py-3"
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
        </div>
      </section>

      <section className="border-b border-line py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="mono-label text-accent-ink">Record / 01</p>
            <h2 className="display mt-4 text-[clamp(2.3rem,4.4vw,4.4rem)]">
              The track record.
            </h2>
            <p className="mt-6 max-w-[19rem] text-[0.96rem] leading-relaxed text-muted">
              Backend, web publishing and AI work at IDN, product engineering at Jagel, an
              academy programme, and earlier engineering and data roles.
            </p>
          </div>

          <div className="lg:col-span-8">
            {experience.map((job, index) => (
              <div
                key={job.company}
                className={`grid gap-4 border-t border-ink pb-9 pt-7 md:grid-cols-12 md:gap-6 ${
                  index === experience.length - 1 ? 'border-b' : ''
                }`}
              >
                <div className="md:col-span-4">
                  <p className="mono-label text-[10px] text-accent-ink">
                    Record / 0{index + 1}
                  </p>
                  <h3 className="mt-3 text-[1.22rem] font-semibold leading-tight tracking-[-0.025em]">
                    {job.company}
                  </h3>
                  <p className="mt-2 font-mono-ui text-[12px] leading-snug text-muted">
                    {job.period}
                  </p>
                  <p className="mt-1 text-[0.88rem] text-muted">
                    {job.location}
                    {job.note ? ` · ${job.note}` : ''}
                  </p>
                </div>
                <div className="md:col-span-8">
                  <p className="text-[1.04rem] font-medium leading-snug tracking-[-0.015em]">
                    {job.role}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {job.bullets.map((bullet) => (
                      <li
                        key={bullet.slice(0, 32)}
                        className="grid grid-cols-[0.75rem_1fr] gap-2.5 text-[0.95rem] leading-[1.62] text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.6rem] h-1 w-1 rounded-full bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {job.files ? (
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-3">
                      <span className="mono-label text-[10px] text-muted">Case files</span>
                      {job.files.map((file) => (
                        <Link
                          key={file.slug}
                          href={`/work/${file.slug}`}
                          className="group inline-flex min-h-10 items-center gap-1.5 text-[0.9rem] font-medium text-accent-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:decoration-accent-ink"
                        >
                          {file.label}
                          <span
                            aria-hidden="true"
                            className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}

            <div className="grid gap-4 pb-2 pt-6 md:grid-cols-12 md:gap-6">
              <p className="mono-label text-muted md:col-span-4">Earlier</p>
              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 md:col-span-8">
                {earlierExperience.map((job) => (
                  <div key={job.company}>
                    <h3 className="text-[1.05rem] font-semibold leading-tight tracking-[-0.02em]">
                      {job.company}
                    </h3>
                    <p className="mt-1 text-[0.94rem] leading-snug text-ink">{job.role}</p>
                    <p className="mt-1.5 font-mono-ui text-[12px] leading-snug text-muted">
                      {job.period} · {job.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper-deep py-16 md:py-24">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="mono-label text-accent-ink">Other files / 02</p>
              <h2 className="display mt-4 text-[clamp(2.2rem,4.2vw,4.2rem)]">
                Other things I&apos;ve built.
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="border-t border-ink">
                {selectedProjects.map((project, index) => (
                  <li
                    key={project.name}
                    className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-6"
                  >
                    <div className="md:col-span-4">
                      <p className="mono-label text-[10px] text-muted">
                        0{index + 1} / Project
                      </p>
                      <h3 className="mt-2 text-[1.12rem] font-semibold tracking-[-0.02em]">
                        {project.name}
                      </h3>
                      <p className="mt-1 font-mono-ui text-[12px] leading-snug text-muted">
                        {project.period}
                      </p>
                    </div>
                    <p className="text-[0.96rem] leading-relaxed text-muted md:col-span-8">
                      {project.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 grid gap-8 border-t border-ink pt-8 md:grid-cols-3 md:gap-10">
            <div>
              <p className="mono-label text-muted">Education</p>
              <h3 className="mt-3 text-[1.1rem] font-semibold leading-snug tracking-[-0.02em]">
                {education.school}
              </h3>
              <p className="mt-1.5 text-[0.92rem] leading-relaxed text-muted">
                {education.degree} · {education.period}
              </p>
            </div>
            <div>
              <p className="mono-label text-muted">Certifications</p>
              <ul className="mt-3 space-y-2">
                {certifications.map((certification) => (
                  <li key={certification} className="text-[0.92rem] leading-relaxed text-muted">
                    {certification}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-label text-muted">Languages</p>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">
                Indonesian (native), English (business proficiency)
              </p>
              <p className="mt-4 text-[0.92rem] leading-relaxed text-muted">
                Based in {site.location}, GMT+7. {site.availabilityShort}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
