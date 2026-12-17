import { readFileSync } from 'node:fs';
import { heroFiles } from '@/lib/guide-config';

export const dynamic = 'force-static';

const EMPTY_PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

// The home page's picture from guide.yml `hero`, copied into the site at build time.
export function GET() {
  // Without a hero the file is a 1x1 transparent picture, which nothing links to.
  if (!heroFiles) return new Response(Buffer.from(EMPTY_PNG, 'base64'), { headers: { 'content-type': 'image/png' } });
  return new Response(readFileSync(heroFiles.light), { headers: { 'content-type': 'image/png' } });
}
