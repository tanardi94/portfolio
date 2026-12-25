'use client';

import { useTheme, type ThemePreference } from './ThemeProvider';

const OPTIONS: { id: ThemePreference; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'system', label: 'System' },
];

function ThemeIcon({ id }: { id: ThemePreference }) {
  if (id === 'light') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-[1.05rem] w-[1.05rem]">
        <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M10 2.2v1.9M10 15.9v1.9M2.2 10h1.9M15.9 10h1.9M4.5 4.5l1.3 1.3M14.2 14.2l1.3 1.3M15.5 4.5l-1.3 1.3M5.8 14.2l-1.3 1.3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'dark') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-[1.05rem] w-[1.05rem]">
        <path
          d="M16.1 12.4A6.6 6.6 0 0 1 7.6 3.9a6.9 6.9 0 1 0 8.5 8.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-[1.05rem] w-[1.05rem]">
      <rect x="2.7" y="3.7" width="14.6" height="9.6" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7.4 16.3h5.2M10 13.3v3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

type ThemeToggleProps = {
  /** `icons` is the compact header control; `labelled` shows text and is used in the footer. */
  variant?: 'icons' | 'labelled';
  className?: string;
};

export default function ThemeToggle({ variant = 'icons', className = '' }: ThemeToggleProps) {
  const { preference, setPreference } = useTheme();
  const labelled = variant === 'labelled';

  return (
    <div
      role="group"
      aria-label="Appearance"
      className={`theme-toggle ${labelled ? 'theme-toggle-labelled' : 'theme-toggle-icons'} ${className}`}
    >
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={preference === option.id}
          aria-label={labelled ? undefined : `${option.label} appearance`}
          title={labelled ? undefined : `${option.label} appearance`}
          onClick={() => setPreference(option.id)}
          className="theme-toggle-btn"
        >
          <ThemeIcon id={option.id} />
          {labelled ? <span>{option.label}</span> : null}
        </button>
      ))}
    </div>
  );
}
