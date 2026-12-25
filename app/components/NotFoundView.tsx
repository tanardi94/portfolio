import Link from 'next/link';

export default function BNotFound() {
  return (
    <section className="flex flex-1 items-center border-b border-line bg-paper">
      <div className="wrap py-24 md:py-36">
        <p className="mono-label text-accent-ink">404 / File not found</p>
        <h1 className="display mt-5 max-w-[13ch] text-[clamp(3rem,8vw,8rem)]">
          This file isn&apos;t in the dossier.
        </h1>
        <p className="mt-7 max-w-lg text-[1.05rem] leading-relaxed text-muted">
          The page you were looking for does not exist or has moved. Open the work index for
          the case files, or head back to the cover.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/#work" className="btn btn-primary">
            Open the dossiers
            <span className="btn-arrow" aria-hidden="true">
              ↓
            </span>
          </Link>
          <Link href="/" className="btn btn-secondary">
            Back home
            <span className="btn-arrow" aria-hidden="true">
              ↖
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
