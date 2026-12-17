import { readFileSync } from 'node:fs';
import { logoFile } from '@/lib/guide-config';

export const dynamic = 'force-static';

// The header logo from guide.yml, copied into the site at build time as /logo.svg. Without one the
// header draws the Oracular mark itself, and this file is that mark.
const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="2" y="2" width="13" height="13" rx="3.5" fill="#1f2937"/><rect x="9" y="9" width="13" height="13" rx="3.5" fill="none" stroke="#1f2937" stroke-width="2.5"/></svg>`;

export function GET() {
  const body = logoFile ? readFileSync(logoFile) : MARK;
  return new Response(body, { headers: { 'content-type': 'image/svg+xml' } });
}
