import Link from 'next/link';
import ContactCta from './ContactCta';
import { works, type Work } from '../data/site';

type WorkViewProps = {
  work: Work;
  next: Work;
  contextTitle: string;
  siblings: Work[];
};

export default function WorkView({ work, next, contextTitle, siblings }: WorkViewProps) {
  const total = String(works.length).padStart(2, '0');
  const systemItems =
    work.flow?.map((step, index) => ({
      key: `0${index + 1} / Flow`,
      title: step.label,
      body: step.body,
    })) ??
    work.modules?.map((module) => ({
      key: module.label,
      title: module.title,
      body: module.body,
    })) ??
    [];

  return (
    <>
      <article>
        <section className="border-b border-line pb-10 pt-5 md:pb-16 md:pt-7">
          <div className="wrap">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
              <Link
                href="/#work"
                className="group inline-flex min-h-10 items-center gap-2 text-[0.9rem] font-medium text-ink"
              >
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:-translate-x-1"
                >
                  ←
                </span>
                <span className="underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:underline group-hover:decoration-ink">
                  All work
                </span>
              </Link>
              <p className="mono-label text-muted">Dossier {work.index} / {total}</p>
            </div>

            <div className="pt-10 md:pt-16">
              <p className="mono-label text-accent-ink">{work.domain}</p>
              <h1 className="display mt-5 max-w-[18ch] text-[clamp(2.7rem,7vw,7rem)]">
                {work.title}
              </h1>

              <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
                <p className="max-w-[42rem] text-[1.18rem] leading-[1.5] tracking-[-0.02em] text-ink lg:col-span-8 md:text-[1.35rem]">
                  {work.summary}
                </p>
                <p className="font-mono-ui text-[12px] leading-relaxed text-muted lg:col-span-4 lg:justify-self-end lg:self-end">
                  {work.company} · {work.period}
                </p>
              </div>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-ink py-6 md:mt-14 md:grid-cols-4 md:gap-x-8">
              <div>
                <dt className="mono-label text-muted">Role</dt>
                <dd className="mt-2 text-[0.95rem] font-medium leading-snug">{work.role}</dd>
              </div>
              <div>
                <dt className="mono-label text-muted">Company</dt>
                <dd className="mt-2 text-[0.95rem] font-medium leading-snug">{work.company}</dd>
              </div>
              <div>
                <dt className="mono-label text-muted">Timeline</dt>
                <dd className="mt-2 text-[0.95rem] font-medium leading-snug">{work.period}</dd>
              </div>
              <div>
                <dt className="mono-label text-muted">
                  {work.stack.length > 0 ? 'Stack' : 'Focus'}
                </dt>
                <dd className="mt-2 text-[0.95rem] font-medium leading-snug">
                  {work.stack.length > 0 ? work.stack.join(' · ') : work.focus}
                </dd>
              </div>
            </dl>

            {siblings.length > 0 ? (
              <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[0.92rem] text-muted">
                <span>Same role at {work.company}:</span>
                {siblings.map((sibling) => (
                  <Link
                    key={sibling.slug}
                    href={`/work/${sibling.slug}`}
                    className="group inline-flex min-h-10 items-center gap-1.5 font-medium text-accent-ink underline decoration-line underline-offset-4 transition-colors duration-300 hover:decoration-accent-ink"
                  >
                    {sibling.title}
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
        </section>

        <section className="border-b border-line py-16 md:py-24">
          <div className="wrap grid gap-9 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="mono-label text-accent-ink">01 / Context</p>
              <h2 className="display mt-4 text-[clamp(2.2rem,4.3vw,4.2rem)]">
                {contextTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              {work.context.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={`text-[1.12rem] leading-[1.6] tracking-[-0.015em] text-ink md:text-[1.22rem] ${
                    index > 0 ? 'mt-5' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              {work.hardBody ? (
                <div className="mt-9 border-l-2 border-accent pl-5 md:mt-11">
                  <p className="mono-label text-muted">{work.hardTitle}</p>
                  <p className="mt-3 max-w-2xl text-[0.98rem] leading-relaxed text-muted">
                    {work.hardBody}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-paper-deep py-16 md:py-24">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="mono-label text-accent-ink">02 / Decision record</p>
              <h2 className="display mt-4 text-[clamp(2.2rem,4.3vw,4.2rem)]">
                Before and after.
              </h2>
              <p className="mt-6 max-w-[19rem] text-[0.95rem] leading-relaxed text-muted">
                The constraint the system had to satisfy, and the decision that answered it.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-px border border-ink bg-ink md:grid-cols-2">
                <div className="bg-paper p-6 md:p-8">
                  <p className="mono-label text-muted">Before / Constraint</p>
                  <p className="mt-5 text-[1.12rem] leading-[1.55] tracking-[-0.015em] text-ink md:text-[1.2rem]">
                    {work.dossier.constraint}
                  </p>
                </div>
                <div className="bg-paper p-6 md:p-8">
                  <p className="mono-label text-accent-ink">After / Decision</p>
                  <p className="mt-5 text-[1.12rem] leading-[1.55] tracking-[-0.015em] text-ink md:text-[1.2rem]">
                    {work.dossier.decision}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line py-16 md:py-24">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="mono-label text-accent-ink">03 / Scope</p>
              <h2 className="display mt-4 text-[clamp(2.2rem,4.3vw,4.2rem)]">
                {work.ownershipTitle}
              </h2>
              <p className="mt-6 max-w-[19rem] text-[0.95rem] leading-relaxed text-muted">
                Where I was hands-on, from the first design decision to the production edge.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ol className="border-t border-ink">
                {work.ownership.map((item, index) => (
                  <li
                    key={item}
                    className="grid grid-cols-[2.75rem_1fr] gap-4 border-b border-line py-5 md:py-6"
                  >
                    <span className="mono-label pt-1 text-accent-ink">0{index + 1}</span>
                    <p className="text-[1.05rem] leading-[1.5] tracking-[-0.015em] text-ink md:text-[1.14rem]">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {systemItems.length > 0 ? (
          <section className="border-b border-line bg-paper-deep py-16 md:py-24">
            <div className="wrap">
              <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <p className="mono-label text-accent-ink">04 / System</p>
                  <h2 className="display mt-4 text-[clamp(2.2rem,4.3vw,4.2rem)]">
                    How the parts fit.
                  </h2>
                </div>
                <p className="max-w-sm text-[0.95rem] leading-relaxed text-muted lg:col-span-4 lg:justify-self-end">
                  The pieces that had to agree.
                </p>
              </div>

              <ol
                className={`mt-10 grid gap-px border border-ink bg-ink sm:grid-cols-2 ${
                  systemItems.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'
                }`}
              >
                {systemItems.map((item, index) => (
                  <li
                    key={item.title}
                    className={`flex flex-col bg-paper p-5 md:min-h-[15rem] md:p-6 ${
                      systemItems.length === 5 && index === 4
                        ? 'sm:col-span-2 lg:col-span-1'
                        : ''
                    }`}
                  >
                    <span className="mono-label text-[10px] text-accent-ink">{item.key}</span>
                    <h3 className="mt-auto pt-8 text-[1.25rem] font-semibold leading-[1.1] tracking-[-0.03em]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[0.88rem] leading-[1.58] text-muted">{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        <section className="border-b border-line py-16 md:py-24">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="mono-label text-accent-ink">05 / Outcome</p>
              <p className="display mt-4 max-w-[15ch] text-[clamp(2.3rem,4.7vw,4.6rem)]">
                {work.outcome}
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
              <p className="text-[1.02rem] leading-relaxed text-ink">{work.outcomeBody}</p>
            </div>
          </div>
        </section>

        <section className="border-b border-line py-14 md:py-20">
          <div className="wrap">
            <div className="flex items-center justify-between gap-4">
              <p className="mono-label text-muted">Next dossier</p>
              <p className="mono-label text-muted">{next.index} / {total}</p>
            </div>
            <Link
              href={`/work/${next.slug}`}
              className="group relative mt-6 grid grid-cols-1 gap-5 border-t border-ink px-1 py-7 sm:grid-cols-12 sm:items-center sm:px-2 md:py-9"
            >
              <span className="mono-label text-accent-ink sm:col-span-1">{next.index}</span>
              <div className="pr-12 sm:col-span-8 sm:pr-0">
                <h2 className="text-[clamp(1.9rem,3.8vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink transition-colors duration-300 group-hover:text-accent-ink">
                  {next.title}
                </h2>
                <p className="mt-2 text-[0.9rem] text-muted">
                  {next.company}
                  {next.company === work.company && next.period === work.period
                    ? ' · same role'
                    : ` · ${next.period}`}
                </p>
              </div>
              <div className="absolute right-1 top-7 sm:static sm:col-span-3 sm:justify-self-end">
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink text-[1.15rem] leading-none text-ink transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-paper"
                >
                  ↗
                </span>
              </div>
            </Link>
          </div>
        </section>
      </article>

      <ContactCta />
    </>
  );
}
