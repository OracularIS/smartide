import { existsSync, lstatSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';
import { ICON_NAMES } from './icon-names';
import { logoProblems } from './svg-logo';

/** The authors' folder: pages, images, guide.yml and topics.json (the old /go/ pages). */
export const docsDir = path.resolve(process.cwd(), 'docs');

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'a colour as #rrggbb');
const icon = z.enum(ICON_NAMES);
const group = z.object({ id: z.string(), label: z.string(), icon: icon.optional() }).strict();
const section = z
  .object({ id: z.string(), label: z.string(), icon: icon.optional(), groups: z.array(group).min(1).optional() })
  .strict();
/** A version or a language: an id in the address (`v/<id>/`, `<id>/`) and the label readers see. */
const choice = z
  .object({ id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'lower-case letters, digits and "-"'), label: z.string().min(1).max(30) })
  .strict();

const guideSchema = z
  .object({
    name: z.string().min(1),
    description: z.string().min(1).max(160),
    colors: z.object({ light: hex, dark: hex }).strict(),
    logo: z.string().endsWith('.svg').optional(),
    hero: z.string().endsWith('.png').optional(),
    start: z.array(z.string()).max(4).default([]),
    stepsIn: z.array(z.string()).default([]),
    extraKeys: z.array(z.string()).default([]),
    bannedTerms: z.array(z.string().min(1)).default([]),
    sections: z.array(section).min(1),
    versions: z.array(choice).default([]),
    languages: z.array(choice).default([]),
  })
  .strict();

export type GuideConfig = z.infer<typeof guideSchema>;

function load(): GuideConfig {
  const file = path.join(docsDir, 'guide.yml');
  const result = guideSchema.safeParse(parse(readFileSync(file, 'utf8')));
  if (!result.success) throw new Error(`docs/guide.yml: ${z.prettifyError(result.error)}`);
  return result.data;
}

export const guide: GuideConfig = load();

// Pages are Markdown (.md). MDX could run code at build time and in the reader's browser.
const mdx = readdirSync(docsDir, { recursive: true, encoding: 'utf8' }).filter((f) => /\.mdx$/i.test(f));
if (mdx.length) throw new Error(`docs/: pages are .md files; rename or remove ${mdx.join(', ')}`);

/** What the accent meets, in each theme: the page, the panels and cards, a hovered row, and the text on an accent button. */
const BACKGROUNDS = { light: ['#ffffff', '#fafafa', '#f4f4f5', '#fafafa'], dark: ['#09090b', '#141416', '#18181b', '#09090b'] };

function luminance(colour: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(colour.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Links and the current page are drawn in the accent, so it must pass WCAG AA (4.5:1) as text.
for (const theme of ['light', 'dark'] as const) {
  for (const bg of BACKGROUNDS[theme]) {
    const ratio = contrast(guide.colors[theme], bg);
    if (ratio < 4.5) {
      throw new Error(
        `docs/guide.yml: colors.${theme} ${guide.colors[theme]} has ${ratio.toFixed(2)}:1 contrast on ${bg}; it needs 4.5:1. Choose a ${theme === 'light' ? 'darker' : 'lighter'} colour.`,
      );
    }
  }
}

/** A file guide.yml names: a real file inside docs/, never a symbolic link or a path outside it. */
function docsFile(key: string, rel: string): string {
  const where = `docs/guide.yml: ${key} ${rel}`;
  const given = path.resolve(docsDir, rel);
  if (!existsSync(given)) throw new Error(`${where} does not exist`);
  if (lstatSync(given).isSymbolicLink()) throw new Error(`${where} is a symbolic link; use the file itself`);
  const real = realpathSync(given);
  if (!real.startsWith(realpathSync(docsDir) + path.sep) || !lstatSync(real).isFile()) {
    throw new Error(`${where} is not a file in docs/`);
  }
  return real;
}

/**
 * The logo file (guide.yml `logo`), served as /logo.svg and shown with <img>, or null for the
 * default mark. It must be a real file inside docs/ (no symlink) and a plain drawing (svg-logo.ts).
 */
export const logoFile: string | null = (() => {
  if (!guide.logo) return null;
  const where = `docs/guide.yml: logo ${guide.logo}`;
  const real = docsFile('logo', guide.logo);
  const problems = logoProblems(readFileSync(real, 'utf8'));
  if (problems.length) {
    throw new Error(`${where} must be a plain drawing. Not allowed: ${problems.slice(0, 5).join('; ')}`);
  }
  return real;
})();

/**
 * The home page's picture (guide.yml `hero`), a PNG in docs/, with its `.dark.png` beside it when
 * there is one: served as /hero.png and /hero.dark.png. Null when the guide has none.
 */
export const heroFiles: { light: string; dark: string } | null = (() => {
  if (!guide.hero) return null;
  const light = docsFile('hero', guide.hero);
  const darkRel = guide.hero.replace(/\.png$/, '.dark.png');
  return { light, dark: existsSync(path.resolve(docsDir, darkRel)) ? docsFile('hero', darkRel) : light };
})();

for (const s of guide.sections) {
  const ids = (s.groups ?? []).map((g) => g.id);
  if (new Set(ids).size !== ids.length) throw new Error(`docs/guide.yml: section ${s.id} lists a group twice`);
}

for (const key of ['versions', 'languages'] as const) {
  const ids = guide[key].map((c) => c.id);
  if (new Set(ids).size !== ids.length) throw new Error(`docs/guide.yml: ${key} lists an id twice`);
}
// A language is the first folder of its address, so it cannot be a name the site already uses there.
const RESERVED = ['v', 'api', 'go', 'images', ...guide.sections.map((s) => s.id)];
for (const l of guide.languages) {
  if (RESERVED.includes(l.id)) throw new Error(`docs/guide.yml: language id "${l.id}" is taken by the site's own addresses`);
}

/**
 * Which version and language this build is: the first of each (at the guide's address) unless
 * GUIDE_VERSION or GUIDE_LANGUAGE names a later one (next.config.mjs puts that build under
 * `v/<id>/` or `<id>/`). Null when guide.yml lists none.
 */
export const thisBuild = (() => {
  const pick = (key: 'versions' | 'languages', env: string) => {
    const wanted = process.env[env] ?? '';
    const list = guide[key];
    if (!wanted) return list[0] ?? null;
    const found = list.find((c) => c.id === wanted);
    if (!found) throw new Error(`${env}="${wanted}" is not one of docs/guide.yml ${key}: ${list.map((c) => c.id).join(', ') || 'none'}`);
    if (found === list[0]) throw new Error(`${env}="${wanted}" is the first of ${key}, built at the guide's address: leave ${env} unset`);
    return found;
  };
  return { version: pick('versions', 'GUIDE_VERSION'), language: pick('languages', 'GUIDE_LANGUAGE') };
})();

/** Front matter: the same fields in every guide, plus the extra keys guide.yml declares. */
export const frontmatterSchema = z
  .object({
    title: z.string().max(60),
    summary: z.string().max(160),
    section: z.enum(guide.sections.map((s) => s.id) as [string, ...string[]]),
    order: z.number().int(),
    group: z.string().optional(),
    keywords: z.string().optional(),
    aliases: z.array(z.string()).optional(),
    since: z.string({ error: 'a version number in quotes, such as "2.5"' }).regex(/^\d+(\.\d+)*$/, 'a version number such as "2.5"').optional(),
    ...Object.fromEntries(guide.extraKeys.map((k) => [k, z.unknown().optional()])),
  })
  .strict()
  .superRefine((d, ctx) => {
    // A section with groups puts every page in one of them; a section without has none.
    const groups = guide.sections.find((s) => s.id === d.section)?.groups?.map((g) => g.id) ?? [];
    if (groups.length && !d.group) ctx.addIssue({ code: 'custom', path: ['group'], message: `needs "group", one of ${groups.join(', ')}` });
    else if (d.group && !groups.includes(d.group)) {
      ctx.addIssue({ code: 'custom', path: ['group'], message: groups.length ? `"group" is one of ${groups.join(', ')}` : `section ${d.section} has no groups` });
    }
  })
  .transform((d) => ({ ...d, description: d.summary }));
