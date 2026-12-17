import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import { guideTree } from '@/lib/source';

export default function Layout({ children }: { children: React.ReactNode }) {
  const base = baseOptions();
  return (
    <DocsLayout {...base} nav={{ ...base.nav, mode: 'top' }} tree={guideTree()}>
      {children}
    </DocsLayout>
  );
}
