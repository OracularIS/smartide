import { defineDocs } from 'fumadocs-mdx/macro';
import { loader } from 'fumadocs-core/source';
import type * as PageTree from 'fumadocs-core/page-tree';
import { frontmatterSchema, guide } from './guide-config';

const docs = defineDocs({
  dir: 'docs',
  docs: { schema: frontmatterSchema },
});

export const source = loader(docs.toFumadocsSource(), { baseUrl: '/' });

export type GuidePage = ReturnType<typeof source.getPages>[number];

export function sectionOf(page: GuidePage) {
  return guide.sections.find((s) => s.id === page.data.section)!;
}

export function pagesIn(sectionId: string): GuidePage[] {
  return source
    .getPages()
    .filter((p) => p.data.section === sectionId)
    .sort((a, b) => a.data.order - b.data.order);
}

/** The sidebar: guide.yml sections in order, each page by its front matter order. */
export function guideTree(): PageTree.Root {
  return {
    name: guide.name,
    children: guide.sections.flatMap((s): PageTree.Node[] => [
      { type: 'separator', name: s.label },
      ...pagesIn(s.id).map((p): PageTree.Item => ({ type: 'page', name: p.data.title, url: p.url })),
    ]),
  };
}
