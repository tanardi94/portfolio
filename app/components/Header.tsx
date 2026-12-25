'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav, site } from '../data/site';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const pathname = usePathname();
  const workActive = pathname.startsWith('/work');
  const aboutActive = pathname === '/about';

  return (
    <header className="site-header sticky top-0 z-50 border-b border-line bg-paper">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 py-2 md:h-[calc(var(--header-h)-1px)] md:flex-nowrap md:py-0">
        <Link
          href="/"
          className="header-id group order-1 flex min-w-0 items-center gap-2.5 sm:gap-3"
        >
          <span className="header-monogram" aria-hidden="true">
            RD
          </span>
          <span className="flex min-w-0 flex-col items-start">
            <span className="header-name">{site.name}</span>
            <span className="header-role">{site.role}</span>
          </span>
          <span className="sr-only">, home</span>
        </Link>

        <nav
          aria-label="Primary"
          className="order-3 flex w-full items-center justify-between border-t border-line/70 py-0.5 md:order-2 md:w-auto md:justify-end md:gap-4 md:border-t-0 md:py-0 lg:gap-6"
        >
          {nav.map((item) => {
            const isWork = item.label === 'Work';
            const isAbout = item.label === 'About';
            const current = (isWork && workActive) || (isAbout && aboutActive);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={current ? 'page' : undefined}
                className="nav-link"
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={site.resume}
            download="Rahardian_Dewa_Bimantara_Backend.pdf"
            aria-label="Download CV (PDF)"
            className="group inline-flex h-11 items-center gap-1.5 rounded-[2px] border border-ink px-3 text-[13px] font-semibold leading-none text-ink transition-colors duration-300 hover:bg-ink hover:text-paper md:ml-0.5 md:h-10"
          >
            CV
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
          <div className="ml-0.5 hidden lg:block">
            <ThemeToggle variant="icons" />
          </div>
        </nav>
      </div>
    </header>
  );
}
