import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { anchorsOf } from '@/lib/remark-guide';
import { docsDir } from '@/lib/guide-config';

export const dynamic = 'force-static';

/** docs/topics.json: { "<topic>": "<folder>/<page>" or "<folder>/<page>#<heading>" }. */
const topicsFile = path.join(docsDir, 'topics.json');
const topics: Record<string, string> = existsSync(topicsFile) ? JSON.parse(readFileSync(topicsFile, 'utf8')) : {};
/** A topic target: a page path in docs/ and an optional heading - no "..", scheme, "//" or other characters. */
const TARGET = /^[a-z0-9-]+(\/[a-z0-9-]+)*(#[a-z0-9-]+)?$/;
for (const [topic, target] of Object.entries(topics)) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(topic)) {
    throw new Error(`topics.json: topic "${topic}" must be lower-case words joined by "-"`);
  }
  if (typeof target !== 'string' || !TARGET.test(target)) {
    throw new Error(`topics.json: ${topic} -> ${JSON.stringify(target)} must be "<folder>/<page>" or "<folder>/<page>#<heading>", lower case`);
  }
}

/** Escapes text for an HTML attribute value. */
function attr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function generateStaticParams() {
  return Object.keys(topics).map((topic) => ({ topic }));
}

/** A stable Help link: /go/<topic>/ forwards to the page and section topics.json names. */
export async function GET(_req: Request, { params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const [page, hash] = topics[topic].split('#');
  const file = path.join(docsDir, `${page}.md`);
  if (!existsSync(file)) throw new Error(`topics.json: ${topic} points to missing page ${page}`);
  if (hash && !anchorsOf(file).has(hash)) throw new Error(`topics.json: ${topic} points to missing #${hash}`);
  const to = attr(`../../${page}/${hash ? `#${hash}` : ''}`);
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${to}"><meta name="robots" content="noindex"><link rel="canonical" href="${to}">
<title>Redirecting</title></head><body><p><a href="${to}">Continue to the guide</a></p></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
