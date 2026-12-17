import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import { guideTree } from '@/lib/source';
import { guide, thisBuild } from '@/lib/guide-config';
import { type SiteChoice, SiteSelect } from '@/components/site-select';

const site = process.env.GUIDE_SITE_PATH ?? '';

/** Where a build is served: a later language under `<id>/`, then a later version under `v/<id>/`. */
function basePath(language: string | undefined, version: string | undefined): string {
  const lang = language && language !== guide.languages[0]?.id ? `/${language}` : '';
  const ver = version && version !== guide.versions[0]?.id ? `/v/${version}` : '';
  return `${site}${lang}${ver}`;
}

/** The version and language selectors, each only when guide.yml lists two or more. */
function selectors(): React.ReactNode {
  const { version, language } = thisBuild;
  const versions: SiteChoice[] = guide.versions.map((v) => ({
    label: v.label,
    base: basePath(language?.id, v.id),
    current: v === version,
  }));
  const languages: SiteChoice[] = guide.languages.map((l) => ({
    label: l.label,
    base: basePath(l.id, version?.id),
    current: l === language,
  }));
  if (versions.length < 2 && languages.length < 2) return null;
  return (
    <div className="guide-selects">
      {versions.length >= 2 && <SiteSelect kind="version" choices={versions} />}
      {languages.length >= 2 && <SiteSelect kind="language" choices={languages} />}
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const base = baseOptions();
  const banner = selectors();
  return (
    <DocsLayout {...base} nav={{ ...base.nav, mode: 'top' }} sidebar={banner ? { banner } : undefined} tree={guideTree()}>
      {children}
    </DocsLayout>
  );
}
