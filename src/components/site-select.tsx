'use client';
import { usePathname } from 'next/navigation';
import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';

/** One version or language: its label and the address its build is served from. */
export interface SiteChoice {
  label: string;
  /** The build's base path, such as `/<repo>/v/1`; the current page's path is added to it. */
  base: string;
  current: boolean;
}

/** Line icons, as in icons.tsx: a tag for versions, a globe for languages. */
const ICONS = {
  version: 'M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4zM7.5 7.5h.01',
  language: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
};

/**
 * A version or language selector: each choice opens the same page in that build. A plain link,
 * not Next's <Link>: each build is its own site.
 */
export function SiteSelect({ kind, choices }: { kind: 'version' | 'language'; choices: SiteChoice[] }) {
  const title = kind === 'version' ? 'Version' : 'Language';
  const pathname = usePathname();
  const page = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const current = choices.find((c) => c.current)!;
  return (
    <Popover>
      <PopoverTrigger className="guide-select" aria-label={`${title}: ${current.label}`} title={title}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="guide-select-icon">
          <path d={ICONS[kind]} />
        </svg>
        <span className="guide-select-value">{current.label}</span>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </PopoverTrigger>
      <PopoverContent align="start" className="guide-select-menu">
        {choices.map((c) => (
          <a key={c.base} href={`${c.base}${page}`} aria-current={c.current ? 'page' : undefined} className="guide-select-item">
            {c.label}
          </a>
        ))}
      </PopoverContent>
    </Popover>
  );
}
