/**
 * The guide dialect: plain GitHub Markdown in, Fumadocs components out.
 *
 *   > [!NOTE] / [!TIP] / [!IMPORTANT] / [!WARNING] / [!CAUTION]   -> <Callout>
 *   an ordered list on a task page (guide.yml stepsIn)            -> <Steps>
 *   <!-- tabs --> then sibling ### headings                       -> <Tabs> (remembered per reader)
 *   <details><summary>..</summary> .. </details>                  -> <Accordions>/<Accordion>
 *   ![alt](images/x.png), with images/x.dark.png if present        -> framed, theme-matched image
 *   *Since 2.5* (an emphasis that is only "Since <version>")       -> a "Since 2.5" badge
 *
 * It is also the build check: a broken link or anchor, a missing image, an image without alt text
 * or any other HTML fails the build with the file and line.
 */
import { existsSync, lstatSync, readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';
import GithubSlugger from 'github-slugger';
import type { Blockquote, Heading, Html, List, Nodes, Parent, Root, RootContent } from 'mdast';
import type { MdxJsxAttribute, MdxJsxFlowElement, MdxJsxTextElement } from 'mdast-util-mdx-jsx';
import type { VFile } from 'vfile';
import { docsDir, guide } from './guide-config';

const ALERTS: Record<string, { type: string; title: string }> = {
  NOTE: { type: 'info', title: 'Note' },
  TIP: { type: 'success', title: 'Tip' },
  IMPORTANT: { type: 'idea', title: 'Important' },
  WARNING: { type: 'warning', title: 'Warning' },
  CAUTION: { type: 'error', title: 'Caution' },
};

type Attr = string | string[] | true;

function attrs(values: Record<string, Attr>): MdxJsxAttribute[] {
  return Object.entries(values).map(([name, value]) => {
    if (value === true) return { type: 'mdxJsxAttribute', name, value: null };
    if (typeof value === 'string') return { type: 'mdxJsxAttribute', name, value };
    return {
      type: 'mdxJsxAttribute',
      name,
      value: {
        type: 'mdxJsxAttributeValueExpression',
        value: JSON.stringify(value),
        data: {
          estree: {
            type: 'Program',
            sourceType: 'module',
            comments: [],
            body: [
              {
                type: 'ExpressionStatement',
                expression: {
                  type: 'ArrayExpression',
                  elements: value.map((v) => ({ type: 'Literal', value: v, raw: JSON.stringify(v) })),
                },
              },
            ],
          },
        },
      },
    };
  });
}

function flow(name: string, a: Record<string, Attr>, children: RootContent[]): MdxJsxFlowElement {
  return { type: 'mdxJsxFlowElement', name, attributes: attrs(a), children: children as MdxJsxFlowElement['children'] };
}

function text(node: Nodes): string {
  if ('value' in node && typeof node.value === 'string' && node.type !== 'html') return node.value;
  if ('children' in node) return (node.children as Nodes[]).map(text).join('');
  return '';
}

/** Every anchor a page offers: its headings, tab labels and accordion titles, as GitHub slugs them. */
const anchorCache = new Map<string, Set<string>>();
export function anchorsOf(file: string, source?: string): Set<string> {
  const cached = source === undefined ? anchorCache.get(file) : undefined;
  if (cached) return cached;
  const md = (source ?? readFileSync(file, 'utf8')).replace(/^(```|~~~)[\s\S]*?^\1/gm, '');
  const slugger = new GithubSlugger();
  const found = new Set<string>();
  const plain = (s: string) => s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '');
  for (const m of md.matchAll(/^#{1,6}[ \t]+(.+?)[ \t]*#*[ \t]*$|<summary>([\s\S]*?)<\/summary>/gm)) {
    found.add(slugger.slug(plain(m[1] ?? m[2]).trim()));
  }
  anchorCache.set(file, found);
  return found;
}

function alerts(tree: Root) {
  tree.children = tree.children.map((node) => {
    if (node.type !== 'blockquote') return node;
    const first = (node as Blockquote).children[0];
    if (first?.type !== 'paragraph' || first.children[0]?.type !== 'text') return node;
    const lead = first.children[0];
    const m = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/.exec(lead.value);
    if (!m) return node;
    lead.value = lead.value.slice(m[0].length);
    if (lead.value === '') first.children.shift();
    const body = first.children.length === 0 ? node.children.slice(1) : node.children;
    const { type, title } = ALERTS[m[1]];
    return flow('Callout', { type, title }, body);
  });
}

function steps(tree: Root, file: VFile) {
  const rel = path.relative(docsDir, file.path);
  if (!guide.stepsIn.includes(rel.split(path.sep)[0])) return;
  tree.children = tree.children.map((node) => {
    if (node.type !== 'list' || !(node as List).ordered || ((node as List).start ?? 1) !== 1) return node;
    return flow('Steps', {}, (node as List).children.map((item) => flow('Step', {}, item.children)));
  });
}

/** <details> blocks at any level become accordions; neighbouring ones share one group. */
function details(parent: Parent, file: VFile) {
  const out: RootContent[] = [];
  const kids = parent.children as RootContent[];
  for (let i = 0; i < kids.length; i++) {
    const node = kids[i];
    if (node.type === 'html' && /^<details>/.test(node.value.trim())) {
      let head = node.value.trim();
      let j = i + 1;
      if (!/<summary>/.test(head) && kids[j]?.type === 'html') head += (kids[j++] as Html).value;
      const summary = /<summary>([\s\S]*?)<\/summary>/.exec(head);
      if (!summary || head.replace(/<details>|<summary>[\s\S]*?<\/summary>/g, '').trim() !== '') {
        file.fail('Write <details>, then <summary>Title</summary>, then a blank line before the content.', node);
      }
      const body: RootContent[] = [];
      while (j < kids.length && !(kids[j].type === 'html' && (kids[j] as Html).value.trim() === '</details>')) {
        body.push(kids[j++]);
      }
      if (j >= kids.length) file.fail('<details> without a matching </details> on its own line.', node);
      const title = summary![1].trim();
      const holder = { type: 'root', children: body } as Root;
      details(holder, file);
      out.push(flow('Accordion', { title, id: new GithubSlugger().slug(title) }, holder.children));
      i = j;
      continue;
    }
    if ('children' in node && node.type !== 'mdxJsxFlowElement') details(node as Parent, file);
    else if (node.type === 'mdxJsxFlowElement') details(node as unknown as Parent, file);
    out.push(node);
  }
  // Group runs of accordions.
  const grouped: RootContent[] = [];
  for (const node of out) {
    const prev = grouped.at(-1) as MdxJsxFlowElement | undefined;
    const isAcc = node.type === 'mdxJsxFlowElement' && node.name === 'Accordion';
    if (isAcc && prev?.type === 'mdxJsxFlowElement' && prev.name === 'Accordions') prev.children.push(node);
    else grouped.push(isAcc ? flow('Accordions', { type: 'multiple' }, [node]) : node);
  }
  parent.children = grouped as Parent['children'];
}

function tabs(tree: Root, file: VFile) {
  const out: RootContent[] = [];
  const kids = tree.children;
  for (let i = 0; i < kids.length; i++) {
    const node = kids[i];
    if (!(node.type === 'html' && node.value.trim() === '<!-- tabs -->')) {
      out.push(node);
      continue;
    }
    const items: { label: string; body: RootContent[] }[] = [];
    let j = i + 1;
    while (j < kids.length) {
      const k = kids[j];
      if (k.type === 'heading' && (k as Heading).depth < 3) break;
      if (k.type === 'heading' && (k as Heading).depth === 3) items.push({ label: text(k), body: [] });
      else if (items.length === 0) file.fail('<!-- tabs --> must be followed by ### headings, one per tab.', k);
      else items.at(-1)!.body.push(k);
      j++;
    }
    if (items.length < 2) file.fail('<!-- tabs --> needs at least two ### headings.', node);
    const labels = items.map((t) => t.label);
    const slug = new GithubSlugger();
    out.push(
      flow(
        'Tabs',
        { items: labels, groupId: labels.join('|'), persist: true, updateAnchor: true },
        items.map((t) => flow('Tab', { value: t.label, id: slug.slug(t.label) }, t.body)),
      ),
    );
    i = j - 1;
  }
  tree.children = out;
}

/**
 * A file a page links to or shows, inside docs/: the real path, or null when it is missing, a
 * symbolic link, or outside docs/ once links are followed - a link could otherwise publish a file
 * from anywhere on the build machine.
 */
export function fileInDocs(abs: string): string | null {
  if (!existsSync(abs) || lstatSync(abs).isSymbolicLink()) return null;
  const real = realpathSync(abs);
  return real.startsWith(realpathSync(docsDir) + path.sep) && lstatSync(real).isFile() ? real : null;
}

/** Only these HTML blocks: a comment on its own, <details> (with its <summary>), </details>, <summary>Title</summary>. */
export const ALLOWED_HTML = [
  /^<!--(?:(?!-->)[\s\S])*-->$/,
  /^<details>(?:\s*<summary>[^<>]*<\/summary>)?$/,
  /^<\/details>$/,
  /^<summary>[^<>]*<\/summary>$/,
];

/** MDX's own syntax - JSX, import/export and {expressions} - which a guide page never uses. */
const MDX_NODES = new Set(['mdxJsxFlowElement', 'mdxJsxTextElement', 'mdxjsEsm', 'mdxFlowExpression', 'mdxTextExpression']);

function walk(node: Nodes, visit: (n: Nodes) => void) {
  visit(node);
  if ('children' in node) for (const c of node.children as Nodes[]) walk(c, visit);
}

/** Links, images and HTML: anything that would ship broken fails the build here. */
function check(tree: Root, file: VFile) {
  const here = file.path;
  const own = anchorsOf(here, String(file.value));
  const problems: string[] = [];
  const report = (message: string, node: Nodes) =>
    problems.push(`  line ${node.position?.start.line ?? '?'}: ${message}`);
  const checkUrl = (url: string, node: Nodes, isImage: boolean) => {
    if (/^(https?:|mailto:)/i.test(url)) return;
    if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url) || url.startsWith('/')) {
      return report(`Link "${url}": use a relative path to a page or image in docs/.`, node);
    }
    const [target, hash] = url.split('#');
    if (target === '') {
      if (!own.has(hash)) report(`Broken link "${url}": this page has no heading "${hash}".`, node);
      return;
    }
    const abs = path.resolve(path.dirname(here), decodeURI(target));
    if (!fileInDocs(abs)) {
      return report(`Broken ${isImage ? 'image' : 'link'} "${url}": ${path.relative(docsDir, abs)} is not a file in docs/ (a symbolic link is not allowed).`, node);
    }
    if (isImage) {
      const dark = abs.replace(/(\.[a-z]+)$/i, '.dark$1');
      if (existsSync(dark) && !fileInDocs(dark)) report(`Image "${url}": ${path.relative(docsDir, dark)} is not a file in docs/ (a symbolic link is not allowed).`, node);
    }
    if (hash && abs.endsWith('.md') && !anchorsOf(abs).has(hash)) {
      report(`Broken link "${url}": ${path.relative(docsDir, abs)} has no heading "${hash}".`, node);
    }
  };
  walk(tree, (node) => {
    if (node.type === 'link' || node.type === 'definition') {
      checkUrl(node.url, node, false);
      // GitHub accepts `page.md`; Fumadocs resolves only `./page.md` and `../page.md` to the page URL.
      if (/^[^./#][^:]*\.md(#|$)/.test(node.url)) node.url = `./${node.url}`;
    }
    if (node.type === 'image') {
      if (!node.alt?.trim()) report(`Image "${node.url}" needs alt text: ![What it shows](${node.url}).`, node);
      checkUrl(node.url, node, true);
    }
    const html = node.type === 'html' ? node.value.trim() : '';
    if (html && !ALLOWED_HTML.some((re) => re.test(html))) {
      report(`HTML is not allowed here: ${html.slice(0, 40)}. Only <details> and <summary>Title</summary> are.`, node);
    }
    if (MDX_NODES.has(node.type)) report(`MDX (${node.type}) is not allowed: pages are plain Markdown.`, node);
  });
  const raw = readFileSync(here, 'utf8').split('\n');
  for (const term of guide.bannedTerms) {
    const re = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
    raw.forEach((line, i) => {
      if (re.test(line)) problems.push(`  line ${i + 1}: "${term}" is in guide.yml bannedTerms.`);
    });
  }
  if (problems.length > 0) {
    file.fail(`${problems.length} problem(s) in ${path.relative(docsDir, here)}:\n${problems.join('\n')}`);
  }
}

/** An image with a .dark sibling is shown as a pair; CSS shows the one for the current theme. */
function darkImages(tree: Root, file: VFile) {
  const found: { parent: Nodes[]; img: Extract<Nodes, { type: 'image' }> }[] = [];
  walk(tree, (node) => {
    if (!('children' in node)) return;
    for (const c of node.children as Nodes[]) if (c.type === 'image') found.push({ parent: node.children as Nodes[], img: c });
  });
  for (const { parent, img } of found) {
    if (/^https?:/.test(img.url)) continue;
    const dark = img.url.replace(/(\.[a-z]+)$/i, '.dark$1');
    if (!fileInDocs(path.resolve(path.dirname(file.path), decodeURI(dark)))) continue;
    const span = (cls: string, child: Nodes): MdxJsxTextElement => ({
      type: 'mdxJsxTextElement',
      name: 'span',
      attributes: attrs({ className: cls }),
      children: [child as MdxJsxTextElement['children'][number]],
    });
    parent.splice(parent.indexOf(img), 1, span('guide-light', img), span('guide-dark', { ...img, url: dark }));
  }
}

/** An emphasis whose whole text is "Since <version>", anywhere: GitHub shows it in italics. */
const SINCE = /^Since \d+(\.\d+)*$/;

/** `*Since 2.5*` becomes a badge. The text stays the same, so a heading's anchor is the one GitHub gives. */
function sinceBadges(tree: Root) {
  walk(tree, (node) => {
    if (!('children' in node)) return;
    const kids = node.children as Nodes[];
    kids.forEach((c, i) => {
      if (c.type !== 'emphasis' || !SINCE.test(text(c).trim())) return;
      kids[i] = {
        type: 'mdxJsxTextElement',
        name: 'span',
        attributes: attrs({ className: 'guide-since' }),
        children: [{ type: 'text', value: text(c).trim() }],
      } as MdxJsxTextElement;
    });
  });
}

export function remarkGuide() {
  return (tree: Root, file: VFile) => {
    check(tree, file);
    alerts(tree);
    steps(tree, file);
    details(tree, file);
    tabs(tree, file);
    darkImages(tree, file);
    sinceBadges(tree);
  };
}
