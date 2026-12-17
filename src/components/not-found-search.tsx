'use client';
import Link from 'fumadocs-core/link';
import { useSearchContext } from 'fumadocs-ui/contexts/search';

export function NotFoundSearch() {
  const { setOpenSearch } = useSearchContext();
  return (
    <div className="mt-8 flex justify-center gap-3">
      <button type="button" onClick={() => setOpenSearch(true)} className="guide-button-primary">
        Search the guide
      </button>
      <Link href="/" className="guide-button">
        Go to the guide home
      </Link>
    </div>
  );
}
