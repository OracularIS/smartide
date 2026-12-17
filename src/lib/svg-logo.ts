import { DOMParser, type Element, type Node } from '@xmldom/xmldom';

/**
 * The guide's logo is published as its own file (/logo.svg), which a reader can open directly, and
 * GitHub Pages cannot send a Content-Security-Policy. So the build accepts only a plain drawing:
 * an allow-list of shape and paint elements and attributes, checked with a real XML parser.
 */

const ELEMENTS = new Set([
  'svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'defs',
  'linearGradient', 'radialGradient', 'stop', 'title', 'desc', 'clipPath', 'mask', 'use',
]);

const ATTRIBUTES = new Set([
  // structure and geometry
  'id', 'class', 'viewBox', 'xmlns', 'width', 'height', 'transform', 'version', 'preserveAspectRatio',
  'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'fx', 'fy', 'd', 'points', 'offset',
  'gradientUnits', 'gradientTransform', 'spreadMethod', 'clipPathUnits', 'maskUnits', 'maskContentUnits',
  // presentation
  'fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin',
  'stroke-miterlimit', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-opacity', 'opacity', 'color',
  'clip-path', 'clip-rule', 'mask', 'display', 'visibility', 'stop-color', 'stop-opacity',
  'shape-rendering', 'vector-effect', 'paint-order', 'style',
]);

const SVG_NS = 'http://www.w3.org/2000/svg';
const XLINK_NS = 'http://www.w3.org/1999/xlink';

/** Every url(...) in a value must point inside the file: url(#id). */
function urlsAreLocal(value: string): boolean {
  return [...value.matchAll(/url\(\s*(['"]?)([^)'"]*)\1\s*\)/gi)].every((m) => m[2].startsWith('#')) &&
    !/url\(\s*$/i.test(value);
}

/** The problems with an SVG logo; empty when it is a plain drawing. */
export function logoProblems(svg: string): string[] {
  const problems: string[] = [];
  if (/<!DOCTYPE|<!ENTITY|<!\[CDATA\[/i.test(svg)) problems.push('a DOCTYPE, entity or CDATA section');
  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(svg)) problems.push('an entity reference');
  if (/<\?(?!xml\s)/i.test(svg)) problems.push('a processing instruction');
  if (problems.length) return problems;

  const errors: string[] = [];
  const doc = new DOMParser({ onError: (level, msg) => level !== 'warning' && errors.push(msg) }).parseFromString(svg, 'image/svg+xml');
  if (errors.length) return [`not well-formed XML: ${errors[0]}`];
  const root = doc.documentElement;
  if (!root || root.localName !== 'svg' || root.namespaceURI !== SVG_NS) return ['the root element must be <svg xmlns="http://www.w3.org/2000/svg">'];

  const visit = (node: Node) => {
    if (node.nodeType === node.TEXT_NODE) {
      const parent = node.parentNode as Element;
      if (node.nodeValue?.trim() && !['title', 'desc'].includes(parent.localName ?? '')) problems.push(`text inside <${parent.localName}>`);
      return;
    }
    if (node.nodeType === node.COMMENT_NODE) return;
    if (node.nodeType !== node.ELEMENT_NODE) return void problems.push(`a node of type ${node.nodeType}`);
    const el = node as Element;
    if (el.namespaceURI !== SVG_NS || !ELEMENTS.has(el.localName ?? '')) {
      problems.push(`the element <${el.tagName}>`);
      return;
    }
    for (let i = 0; i < el.attributes.length; i++) {
      const a = el.attributes.item(i)!;
      const name = a.name;
      const value = a.value;
      const isHref = name === 'href' || (a.namespaceURI === XLINK_NS && a.localName === 'href');
      if (isHref) {
        if (el.localName !== 'use' || !/^#[A-Za-z_][\w.-]*$/.test(value)) problems.push(`${name}="${value}" on <${el.localName}> (only <use> with href="#id")`);
        continue;
      }
      if (name === 'xmlns:xlink' && value === XLINK_NS) continue;
      if (!ATTRIBUTES.has(name)) {
        problems.push(`the attribute ${name} on <${el.localName}>`);
        continue;
      }
      if (/url\(/i.test(value) && !urlsAreLocal(value)) problems.push(`${name}="${value}" (url() may point only to #id)`);
      if (/javascript:|expression\(|@import|\\/i.test(value)) problems.push(`${name}="${value}"`);
    }
    for (let c = el.firstChild; c; c = c.nextSibling) visit(c);
  };
  visit(root);
  return problems;
}
