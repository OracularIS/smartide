import { defineDocs } from 'fumadocs-mdx/macro';
import { loader } from 'fumadocs-core/source';
import type * as PageTree from 'fumadocs-core/page-tree';
import { createElement } from 'react';
import { Icon } from '@/components/icons';
import { frontmatterSchema, guide } from './guide-config';

// Markdown only: an .mdx file could hold JSX, imports and expressions, which the build check
// (remark-guide.ts) refuses; it is never loaded, and guide-config.ts fails the build on one.
const docs = defineDocs({
  dir: 'docs',
  docs: { schema: frontmatterSchema, files: ['**/*.md'] },
});

export const source = loader(docs.toFumadocsSource(), { baseUrl: '/' });

export type GuidePage = ReturnType<typeof source.getPages>[number];
export type GuideSection = (typeof guide.sections)[number];

export function sectionOf(page: GuidePage) {
  return guide.sections.find((s) => s.id === page.data.section)!;
}

/** A section's pages in sidebar order: by group, as guide.yml lists them, then by front matter order. */
export function pagesIn(sectionId: string): GuidePage[] {
  const groups = guide.sections.find((s) => s.id === sectionId)?.groups ?? [];
  const groupIndex = (p: GuidePage) => groups.findIndex((g) => g.id === p.data.group);
  return source
    .getPages()
    .filter((p) => p.data.section === sectionId)
    .sort((a, b) => groupIndex(a) - groupIndex(b) || a.data.order - b.data.order);
}

/** A page by its path in docs/ without .md (`how-to/run-a-query`); the build fails on a missing one. */
export function pageAt(rel: string): GuidePage {
  const page = source.getPage(rel.split('/'));
  if (!page) throw new Error(`docs/guide.yml: "${rel}" is not a page in docs/`);
  return page;
}

const item = (p: GuidePage): PageTree.Item => ({ type: 'page', name: p.data.title, url: p.url });

/**
 * The sidebar: guide.yml sections in order under their labels. A section with groups shows each
 * as a folder that opens to its pages (the current page's folder is open).
 */
export function guideTree(): PageTree.Root {
  return {
    name: guide.name,
    children: guide.sections.flatMap((s): PageTree.Node[] => {
      const pages = pagesIn(s.id);
      const children: PageTree.Node[] = s.groups
        ? s.groups.map(
            (g): PageTree.Folder => ({
              type: 'folder',
              name: g.label,
              icon: g.icon ? createElement(Icon, { name: g.icon }) : undefined,
              children: pages.filter((p) => p.data.group === g.id).map(item),
            }),
          )
        : pages.map(item);
      return [{ type: 'separator', name: s.label }, ...children];
    }),
  };
}
