import { site } from '../data/site';

export default function ContactCta() {
  return (
    <section
      id="contact"
      className="on-panel trace-grid bg-panel text-on-panel"
    >
      <div className="wrap py-20 md:py-28 lg:py-32">
        <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
          <p className="mono-label text-accent-bright">Contact</p>
          <p className="mono-label text-on-panel-muted">Surabaya, Indonesia · GMT+7</p>
        </div>

        <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-14">
          <h2 className="display text-[clamp(2.8rem,6.4vw,6.7rem)] lg:col-span-8">
            Let&apos;s build the part that has to work.
          </h2>

          <div className="lg:col-span-4 lg:self-end">
            <p className="text-[0.98rem] leading-relaxed text-on-panel-muted">
              I&apos;m open to all full-time software engineering roles across backend, payments,
              platform and AI teams, remote or onsite, including international roles. Freelance
              work is welcome too. If that is what you are hiring for, email me with the problem
              your team is solving.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-8 md:mt-20 md:pt-10">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex max-w-full flex-wrap items-baseline gap-x-4 gap-y-2 text-[clamp(1.75rem,5.2vw,4.7rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-on-panel underline decoration-white/25 decoration-[1.5px] underline-offset-[0.12em] transition-colors duration-300 hover:text-accent-bright hover:decoration-accent-bright"
          >
            <span className="break-all sm:break-normal">{site.email}</span>
            <span
              aria-hidden="true"
              className="inline-block text-[0.55em] leading-none transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1"
            >
              ↗
            </span>
          </a>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.92rem] font-medium">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-1.5 text-on-panel/90 underline-offset-4 transition-colors duration-300 hover:text-accent-bright hover:underline"
            >
              LinkedIn
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-1.5 text-on-panel/90 underline-offset-4 transition-colors duration-300 hover:text-accent-bright hover:underline"
            >
              GitHub
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
            <a
              href={site.resume}
              download="Rahardian_Dewa_Bimantara_Backend.pdf"
              className="group inline-flex min-h-11 items-center gap-1.5 text-on-panel/90 underline-offset-4 transition-colors duration-300 hover:text-accent-bright hover:underline"
            >
              Download CV
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </div>
          <p className="font-mono-ui text-[12px] leading-relaxed text-on-panel-muted">
            {site.phone}
          </p>
        </div>
      </div>
    </section>
  );
}
