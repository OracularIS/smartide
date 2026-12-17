import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getMDXComponents } from '@/components/mdx';
import { Icon } from '@/components/icons';
import { guide, heroFiles } from '@/lib/guide-config';
import { type GuidePage, pageAt, pagesIn, sectionOf, source } from '@/lib/source';

const base = process.env.GUIDE_BASE_PATH ?? '';

/** A card: the page or group it opens, a line under its title and, optionally, an icon or a number. */
function GuideCard(props: { href: string; title: string; text: string; lead?: React.ReactNode }) {
  return (
    <Link href={props.href} className="guide-card not-prose">
      {props.lead}
      <span className="guide-card-title">{props.title}</span>
      <span className="guide-card-text">{props.text}</span>
    </Link>
  );
}

/** A page's section, and its group when it has one: "How to · The agent". */
function eyebrow(page: GuidePage): string {
  const section = sectionOf(page);
  const group = section.groups?.find((g) => g.id === page.data.group);
  return group ? `${section.label} · ${group.label}` : section.label;
}

/** Up to three page titles, as the line under a group's card. */
const titles = (pages: GuidePage[]) =>
  pages
    .slice(0, 3)
    .map((p) => p.data.title)
    .join(' · ') + (pages.length > 3 ? ' and more' : '');

/** The home page: a hero, the guide's first steps (guide.yml `start`), a card per group and section. */
function Home({ page, MDX }: { page: GuidePage; MDX: React.ComponentType<{ components?: ReturnType<typeof getMDXComponents> }> }) {
  const start = guide.start.map(pageAt);
  const first = start[0] ?? pagesIn(guide.sections[0].id).find((p) => p.slugs.length > 0);
  const started = new Set(start.map((p) => p.url));
  const browse = guide.sections.flatMap((s) => {
    const pages = pagesIn(s.id).filter((p) => p.slugs.length > 0);
    // A section whose every page is already under Start here gets no card of its own.
    if (!s.groups && pages.every((p) => started.has(p.url))) return [];
    if (s.groups) {
      return s.groups.map((g) => {
        const inGroup = pages.filter((p) => p.data.group === g.id);
        return { key: `${s.id}/${g.id}`, title: g.label, icon: g.icon ?? s.icon, href: inGroup[0]?.url, text: titles(inGroup) };
      });
    }
    return [{ key: s.id, title: s.label, icon: s.icon, href: pages[0]?.url, text: titles(pages) }];
  });

  return (
    <div className="guide-home flex flex-col gap-14">
      <section className="guide-hero">
        <div>
          <p className="guide-eyebrow">Smart IS user guide</p>
          <DocsTitle className="mt-4">{guide.name}</DocsTitle>
          <p className="guide-hero-lead">{page.data.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {first && (
              <Link href={first.url} className="guide-button-primary">
                Get started <span aria-hidden="true">→</span>
              </Link>
            )}
            {start[1] && (
              <Link href={start[1].url} className="guide-button">
                {start[1].data.title}
              </Link>
            )}
          </div>
        </div>
        {heroFiles && (
          <div className="guide-hero-shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="guide-light" src={`${base}/hero.png`} alt="" width={1280} height={800} fetchPriority="high" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="guide-dark" src={`${base}/hero.dark.png`} alt="" width={1280} height={800} />
          </div>
        )}
      </section>

      <DocsBody className="max-w-[760px]">
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>

      {start.length > 0 && (
        <section aria-labelledby="start-here">
          <h2 id="start-here" className="guide-h2">
            Start here
          </h2>
          <ol className="guide-steps">
            {start.map((p, i) => (
              <li key={p.url} className="flex">
                <GuideCard
                  href={p.url}
                  title={p.data.title}
                  text={p.data.summary}
                  lead={<span className="guide-step-num">{i + 1}</span>}
                />
              </li>
            ))}
          </ol>
        </section>
      )}

      <section aria-labelledby="browse">
        <h2 id="browse" className="guide-h2">
          Browse the guide
        </h2>
        <div className="guide-grid">
          {browse
            .filter((b) => b.href)
            .map((b) => (
              <GuideCard
                key={b.key}
                href={b.href!}
                title={b.title}
                text={b.text}
                lead={
                  b.icon ? (
                    <span className="guide-icon">
                      <Icon name={b.icon} />
                    </span>
                  ) : undefined
                }
              />
            ))}
        </div>
      </section>
    </div>
  );
}

export default async function Page(props: { params: Promise<{ slug?: string[] }> }) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  if (page.slugs.length === 0) {
    return (
      <DocsPage full toc={[]} footer={{ enabled: false }}>
        <Home page={page} MDX={MDX} />
      </DocsPage>
    );
  }

  return (
    <DocsPage toc={toc} breadcrumb={{ enabled: false }}>
      <p className="guide-eyebrow">{eyebrow(page)}</p>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-2">{page.data.description}</DocsDescription>
      {page.data.since && <p className="guide-since guide-since-page">Since {page.data.since}</p>}
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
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
