import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getMDXComponents } from '@/components/mdx';
import { guide } from '@/lib/guide-config';
import { pagesIn, sectionOf, source } from '@/lib/source';

export default async function Page(props: { params: Promise<{ slug?: string[] }> }) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const isHome = page.slugs.length === 0;

  return (
    <DocsPage toc={toc}>
      <p className="guide-eyebrow">{sectionOf(page).label}</p>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
        {isHome && (
          <Cards>
            {guide.sections.map((s) => {
              const first = pagesIn(s.id).find((p) => p.slugs.length > 0);
              return first ? (
                <Card key={s.id} title={s.label} href={first.url} description={first.data.summary} />
              ) : null;
            })}
          </Cards>
        )}
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();
  // The home page is the guide itself: "Smart IDE Docs", not "Smart IDE - Smart IDE Docs".
  if (page.slugs.length === 0) return { title: { absolute: `${guide.name} Docs` }, description: page.data.description };
  return { title: page.data.title, description: page.data.description };
}
