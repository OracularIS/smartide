import { existsSync, lstatSync, readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';
import { logoProblems } from './svg-logo';

/** The authors' folder: pages, images, guide.yml and topics.json. */
export const docsDir = path.resolve(process.cwd(), 'docs');

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'a colour as #rrggbb');

const guideSchema = z
  .object({
    name: z.string().min(1),
    description: z.string().min(1).max(160),
    colors: z.object({ light: hex, dark: hex }).strict(),
    logo: z.string().endsWith('.svg').optional(),
    stepsIn: z.array(z.string()).default([]),
    extraKeys: z.array(z.string()).default([]),
    bannedTerms: z.array(z.string().min(1)).default([]),
    sections: z.array(z.object({ id: z.string(), label: z.string() }).strict()).min(1),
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

/** What the accent meets: the page backgrounds (dark: page, card, dialog) and the button text on it. */
const BACKGROUNDS = { light: ['#ffffff'], dark: ['#0b0d0c', '#101312', '#121514', '#04140d'] };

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

/**
 * The logo file (guide.yml `logo`), served as /logo.svg and shown with <img>, or null for the
 * Oracular mark. It must be a real file inside docs/ (no symlink) and a plain drawing (svg-logo.ts).
 */
export const logoFile: string | null = (() => {
  if (!guide.logo) return null;
  const where = `docs/guide.yml: logo ${guide.logo}`;
  const given = path.resolve(docsDir, guide.logo);
  if (!existsSync(given)) throw new Error(`${where} does not exist`);
  if (lstatSync(given).isSymbolicLink()) throw new Error(`${where} is a symbolic link; use the file itself`);
  const real = realpathSync(given);
  if (!real.startsWith(realpathSync(docsDir) + path.sep) || !lstatSync(real).isFile()) {
    throw new Error(`${where} is not a file in docs/`);
  }
  const problems = logoProblems(readFileSync(real, 'utf8'));
  if (problems.length) {
    throw new Error(`${where} must be a plain drawing. Not allowed: ${problems.slice(0, 5).join('; ')}`);
  }
  return real;
})();

/** Front matter: the same fields in every guide, plus the extra keys guide.yml declares. */
export const frontmatterSchema = z
  .object({
    title: z.string().max(60),
    summary: z.string().max(160),
    section: z.enum(guide.sections.map((s) => s.id) as [string, ...string[]]),
    order: z.number().int(),
    keywords: z.string().optional(),
    aliases: z.array(z.string()).optional(),
    ...Object.fromEntries(guide.extraKeys.map((k) => [k, z.unknown().optional()])),
  })
  .strict()
  .transform((d) => ({ ...d, description: d.summary }));
