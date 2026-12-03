/**
 * Browser-side helpers for the article editor.
 * `cleanPastedHtml` turns anything from Word, Google Docs, websites or chat apps
 * into the small set of tags the site styles itself (see `sanitize.ts`).
 */

type Marks = { strong?: boolean; em?: boolean; u?: boolean };

const DROP = new Set([
  'script', 'style', 'meta', 'link', 'head', 'title', 'noscript', 'iframe', 'object',
  'embed', 'img', 'svg', 'video', 'audio', 'canvas', 'button', 'input', 'select', 'textarea', 'form',
]);
const BLOCK_TAGS = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'blockquote', 'div', 'table', 'pre']);
const HEADING_MAP: Record<string, string> = { h1: 'h2', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h4', h6: 'h4' };

const BULLET_RE = /^\s*(?:[•·▪▫◦●○■□‣⁃*•·●]|[-–—])\s+/;
const ORDERED_RE = /^\s*(?:\d{1,3}|[a-zA-Z])[.)]\s+/;

function isBoldStyle(value: string) {
  if (!value) return null;
  if (value === 'bold' || value === 'bolder') return true;
  const n = Number(value);
  if (!Number.isNaN(n)) return n >= 600;
  if (value === 'normal' || value === 'lighter') return false;
  return null;
}

function safeHref(href: string | null) {
  if (!href) return null;
  const value = href.trim();
  if (/^(https?:|mailto:|tel:)/i.test(value)) return value;
  if (value.startsWith('/') || value.startsWith('#')) return value;
  return null;
}

function wrapMarks(node: Node, marks: Marks): Node {
  let current = node;
  if (marks.u) {
    const el = document.createElement('u');
    el.appendChild(current);
    current = el;
  }
  if (marks.em) {
    const el = document.createElement('em');
    el.appendChild(current);
    current = el;
  }
  if (marks.strong) {
    const el = document.createElement('strong');
    el.appendChild(current);
    current = el;
  }
  return current;
}

function hasBlockChild(el: Element) {
  return Array.from(el.children).some((c) => BLOCK_TAGS.has(c.tagName.toLowerCase()));
}

function walkChildren(node: Node, marks: Marks): Node[] {
  return Array.from(node.childNodes).flatMap((child) => walk(child, marks));
}

function walk(node: Node, marks: Marks): Node[] {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = (node.textContent || '').replace(/[ \s]+/g, ' ');
    if (!text) return [];
    return [wrapMarks(document.createTextNode(text), marks)];
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return [];

  const el = node as HTMLElement;
  const tag = el.tagName.toLowerCase();
  if (DROP.has(tag) || tag.includes(':')) return [];
  if (el.getAttribute('aria-hidden') === 'true') return [];

  if (tag === 'br') return [document.createElement('br')];

  // Inline formatting. Google Docs wraps everything in <b style="font-weight:normal">.
  const style = el.style;
  const styleBold = isBoldStyle(style?.fontWeight || '');
  let next = marks;
  if (tag === 'b' || tag === 'strong') {
    if (styleBold !== false) next = { ...next, strong: true };
  } else if (styleBold === true) {
    next = { ...next, strong: true };
  }
  if (tag === 'i' || tag === 'em' || style?.fontStyle === 'italic') next = { ...next, em: true };
  if (tag === 'u' || (style?.textDecorationLine || style?.textDecoration || '').includes('underline')) {
    if (tag !== 'a') next = { ...next, u: true };
  }

  if (tag === 'a') {
    const href = safeHref(el.getAttribute('href'));
    const children = walkChildren(el, { ...marks, u: false });
    if (!href || children.length === 0) return children;
    const a = document.createElement('a');
    a.setAttribute('href', href);
    children.forEach((c) => a.appendChild(c));
    return [a];
  }

  if (HEADING_MAP[tag]) {
    const children = walkChildren(el, { ...marks, strong: false });
    if (!children.length) return [];
    const h = document.createElement(HEADING_MAP[tag]);
    children.forEach((c) => h.appendChild(c));
    // headings are already bold in the site style; drop redundant <strong>
    h.querySelectorAll('strong').forEach((st) => st.replaceWith(...Array.from(st.childNodes)));
    return [h];
  }

  if (tag === 'p' || tag === 'blockquote' || tag === 'pre') {
    const out = tag === 'blockquote' ? 'blockquote' : 'p';
    if (out === 'blockquote' && hasBlockChild(el)) {
      const q = document.createElement('blockquote');
      const inner = walkChildren(el, next).map((n) => (n.nodeName === 'P' ? (n as HTMLElement).innerHTML : (n as HTMLElement).outerHTML ?? n.textContent ?? ''));
      q.innerHTML = inner.join('<br>');
      return q.textContent?.trim() ? [q] : [];
    }
    const children = walkChildren(el, next);
    if (!children.length) return [];
    const p = document.createElement(out);
    children.forEach((c) => p.appendChild(c));
    return [p];
  }

  if (tag === 'ul' || tag === 'ol') {
    const list = document.createElement(tag);
    Array.from(el.childNodes).forEach((child) => {
      const items = walk(child, next);
      items.forEach((n) => {
        if (n.nodeName === 'LI') list.appendChild(n);
        else if (n.nodeName === 'UL' || n.nodeName === 'OL') {
          // nested list: attach to previous li
          const last = list.lastElementChild;
          if (last) last.appendChild(n);
        } else if (n.textContent?.trim()) {
          const li = document.createElement('li');
          li.appendChild(n);
          list.appendChild(li);
        }
      });
    });
    return list.children.length ? [list] : [];
  }

  if (tag === 'li') {
    const li = document.createElement('li');
    const children = walkChildren(el, next);
    children.forEach((c, i) => {
      // <li><p>text</p></li> from Docs: unwrap block children, keep line breaks between them
      if (c.nodeName === 'P' || /^H[2-4]$/.test(c.nodeName)) {
        if (li.childNodes.length) li.appendChild(document.createElement('br'));
        Array.from(c.childNodes).forEach((n) => li.appendChild(n));
      } else {
        li.appendChild(c);
      }
    });
    return li.textContent?.trim() || li.querySelector('ul,ol') ? [li] : [];
  }

  if (tag === 'div' || tag === 'section' || tag === 'article' || tag === 'td' || tag === 'th' || tag === 'li') {
    if (!hasBlockChild(el)) {
      const children = walkChildren(el, next);
      if (!children.length) return [];
      const p = document.createElement('p');
      children.forEach((c) => p.appendChild(c));
      return [p];
    }
    return walkChildren(el, next);
  }

  // span, font, table, tr, tbody, etc.: unwrap
  return walkChildren(el, next);
}

/** Group consecutive "• item" / "1. item" paragraphs (typical Word/PDF/chat output) into real lists. */
function convertFakeLists(root: HTMLElement) {
  const children = Array.from(root.children);
  let i = 0;
  while (i < children.length) {
    const el = children[i];
    if (el.tagName !== 'P') { i++; continue; }
    const text = el.textContent || '';
    const type = BULLET_RE.test(text) ? 'ul' : ORDERED_RE.test(text) && !/^\s*[a-zA-Z][.)]\s/.test(text) ? 'ol' : null;
    if (!type) { i++; continue; }
    const re = type === 'ul' ? BULLET_RE : ORDERED_RE;
    const list = document.createElement(type);
    let j = i;
    while (j < children.length && children[j].tagName === 'P' && re.test(children[j].textContent || '')) {
      const li = document.createElement('li');
      li.innerHTML = children[j].innerHTML;
      // strip the marker from the first text node
      const first = li.firstChild;
      if (first && first.nodeType === Node.TEXT_NODE) {
        first.textContent = (first.textContent || '').replace(re, '');
      } else if (first && first.firstChild && first.firstChild.nodeType === Node.TEXT_NODE) {
        first.firstChild.textContent = (first.firstChild.textContent || '').replace(re, '');
      }
      list.appendChild(li);
      j++;
    }
    // a lone "1." line is more likely a sentence than a list
    if (type === 'ol' && list.children.length < 2) { i++; continue; }
    root.insertBefore(list, children[i]);
    for (let k = i; k < j; k++) children[k].remove();
    i = j;
  }
}

function tidy(root: HTMLElement) {
  root.querySelectorAll('p, h2, h3, h4, li, blockquote').forEach((el) => {
    // trim stray leading/trailing spaces and <br>
    while (el.firstChild && ((el.firstChild.nodeType === Node.TEXT_NODE && !(el.firstChild.textContent || '').trim()) || el.firstChild.nodeName === 'BR')) el.firstChild.remove();
    while (el.lastChild && ((el.lastChild.nodeType === Node.TEXT_NODE && !(el.lastChild.textContent || '').trim()) || el.lastChild.nodeName === 'BR')) el.lastChild.remove();
    if (el.firstChild?.nodeType === Node.TEXT_NODE) el.firstChild.textContent = (el.firstChild.textContent || '').replace(/^\s+/, '');
    if (el.lastChild?.nodeType === Node.TEXT_NODE) el.lastChild.textContent = (el.lastChild.textContent || '').replace(/\s+$/, '');
    if (!el.textContent?.trim() && !el.querySelector('ul,ol')) el.remove();
  });
  // merge neighbours like <strong>a</strong><strong>b</strong>
  (['strong', 'em', 'u'] as const).forEach((t) => {
    root.querySelectorAll(t).forEach((el) => {
      const next = el.nextSibling;
      if (next && next.nodeName.toLowerCase() === t) {
        while (next.firstChild) el.appendChild(next.firstChild);
        next.remove();
      }
    });
  });
}

/** Wrap loose inline runs at the root in <p>, keeping block elements as they are. */
function wrapRoot(nodes: Node[]): HTMLElement {
  const root = document.createElement('div');
  let run: HTMLParagraphElement | null = null;
  nodes.forEach((n) => {
    const isBlock = n.nodeType === Node.ELEMENT_NODE && ['P', 'H2', 'H3', 'H4', 'UL', 'OL', 'BLOCKQUOTE'].includes(n.nodeName);
    if (isBlock) {
      run = null;
      root.appendChild(n);
    } else {
      if (!run) {
        run = document.createElement('p');
        root.appendChild(run);
      }
      run.appendChild(n);
    }
  });
  return root;
}

export function cleanHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const root = wrapRoot(walkChildren(doc.body, {}));
  convertFakeLists(root);
  tidy(root);
  return root.innerHTML;
}

export function cleanPastedHtml(html: string): string {
  // Strip Word/Docs fragment markers before parsing
  const cleaned = html.replace(/<!--(StartFragment|EndFragment)-->/g, '').replace(/<o:p>\s*<\/o:p>/g, '');
  return cleanHtml(cleaned);
}

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function plainTextToHtml(text: string): string {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const html = lines
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => `<p>${escapeHtml(l)}</p>`)
    .join('');
  return cleanHtml(html);
}

export function htmlToPlainLength(html: string) {
  const el = document.createElement('div');
  el.innerHTML = html;
  const text = (el.textContent || '').trim();
  return { words: text ? text.split(/\s+/).length : 0, chars: text.length };
}
