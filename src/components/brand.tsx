import { guide, logoFile } from '@/lib/guide-config';

/** The Oracular mark: two interlocking rounded squares, drawn inline (no external asset). */
function Mark() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className="text-fd-primary shrink-0">
      <rect x="2" y="2" width="13" height="13" rx="3.5" fill="currentColor" />
      <rect x="9" y="9" width="13" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

/** The header's title: the guide's logo (guide.yml `logo`) or the Oracular mark, then the guide's name. */
export function Brand() {
  return (
    <span className="flex items-center gap-2 font-semibold whitespace-nowrap">
      {logoFile ? (
        // An <img>, never inlined: nothing in the file can run. app/logo.svg/route.ts serves it.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`${process.env.GUIDE_BASE_PATH ?? ''}/logo.svg`} alt="" width={24} height={24} className="shrink-0" />
      ) : (
        <Mark />
      )}
      <span className="text-fd-muted-foreground font-normal max-sm:hidden">Oracular</span>
      <span className="text-fd-muted-foreground font-normal max-sm:hidden" aria-hidden="true">/</span>
      <span>{guide.name}</span>
    </span>
  );
}
