import { site } from '../data/site';
import ThemeToggle from './ThemeToggle';

export default function Footer() {
  return (
    <footer className="site-footer on-panel bg-panel text-on-panel">
      <div className="wrap border-t border-white/10 py-4 text-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
          <p className="font-mono-ui text-[12px] leading-relaxed text-on-panel-muted">
            © 2026 {site.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-0">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-on-panel/85 underline-offset-4 transition-colors duration-300 hover:text-accent-bright hover:underline"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-on-panel/85 underline-offset-4 transition-colors duration-300 hover:text-accent-bright hover:underline"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center text-on-panel/85 underline-offset-4 transition-colors duration-300 hover:text-accent-bright hover:underline"
            >
              Email
            </a>
            <a
              href="#main-content"
              className="inline-flex min-h-11 items-center gap-1.5 text-on-panel/85 underline-offset-4 transition-colors duration-300 hover:text-accent-bright hover:underline"
            >
              Back to top
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 lg:hidden">
          <p className="mono-label text-[10px] text-on-panel-muted">Appearance</p>
          <ThemeToggle variant="labelled" />
        </div>
      </div>
    </footer>
  );
}
