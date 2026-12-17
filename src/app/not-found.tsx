import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import { guideTree } from '@/lib/source';
import { NotFoundSearch } from '@/components/not-found-search';

export default function NotFound() {
  const base = baseOptions();
  return (
    <DocsLayout {...base} nav={{ ...base.nav, mode: 'top' }} tree={guideTree()}>
      <main className="mx-auto w-full max-w-2xl px-6 py-24 text-center">
        <p className="guide-eyebrow">404</p>
        <h1 className="text-3xl font-semibold tracking-tight">This page is not in the guide</h1>
        <p className="mt-4 text-fd-muted-foreground">It may have moved. Search the guide, or start from the home page.</p>
        <NotFoundSearch />
      </main>
    </DocsLayout>
  );
}
