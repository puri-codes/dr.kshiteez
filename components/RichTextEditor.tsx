'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { cleanHtml, cleanPastedHtml, htmlToPlainLength, plainTextToHtml } from '../lib/richtext';

type Props = {
  value: string;
  onChange: (html: string) => void;
  label?: string;
  placeholder?: string;
};

type ActiveState = {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  ul: boolean;
  ol: boolean;
  block: string;
  link: boolean;
};

const EMPTY_STATE: ActiveState = { bold: false, italic: false, underline: false, ul: false, ol: false, block: 'p', link: false };

const Icon = ({ d, children }: { d?: string; children?: React.ReactNode }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
);

function isEmptyHtml(html: string) {
  return !html || !html.replace(/<(?!img)[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();
}

export const RichTextEditor: React.FC<Props> = ({ value, onChange, label = 'Content', placeholder = 'Start writing, or paste text from Word, Google Docs or anywhere else.' }) => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const lastEmitted = useRef<string>('');
  const savedRange = useRef<Range | null>(null);
  const [active, setActive] = useState<ActiveState>(EMPTY_STATE);
  const [empty, setEmpty] = useState(isEmptyHtml(value));
  const [counts, setCounts] = useState({ words: 0, chars: 0 });
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  // Load external value into the editor without disturbing the caret while typing
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (value !== lastEmitted.current) {
      el.innerHTML = isEmptyHtml(value) ? '<p><br></p>' : value;
      lastEmitted.current = value;
      setEmpty(isEmptyHtml(value));
      setCounts(htmlToPlainLength(el.innerHTML));
    }
  }, [value]);

  const emit = useCallback(() => {
    const el = editorRef.current;
    if (!el) return;
    const html = isEmptyHtml(el.innerHTML) ? '' : el.innerHTML;
    lastEmitted.current = html;
    setEmpty(!html);
    setCounts(htmlToPlainLength(el.innerHTML));
    onChange(html);
  }, [onChange]);

  const selectionInEditor = () => {
    const el = editorRef.current;
    const sel = window.getSelection();
    return Boolean(el && sel && sel.rangeCount > 0 && el.contains(sel.anchorNode));
  };

  const refreshActive = useCallback(() => {
    if (!selectionInEditor()) return;
    const sel = window.getSelection();
    const anchor = sel?.anchorNode instanceof Element ? sel.anchorNode : sel?.anchorNode?.parentElement;
    let block = 'p';
    try {
      block = (document.queryCommandValue('formatBlock') || 'p').toLowerCase().replace(/[<>]/g, '');
    } catch { /* ignore */ }
    setActive({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      ul: document.queryCommandState('insertUnorderedList'),
      ol: document.queryCommandState('insertOrderedList'),
      block: block === 'div' ? 'p' : block,
      link: Boolean(anchor?.closest('a')),
    });
  }, []);

  useEffect(() => {
    document.addEventListener('selectionchange', refreshActive);
    return () => document.removeEventListener('selectionchange', refreshActive);
  }, [refreshActive]);

  const exec = (command: string, arg?: string) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    document.execCommand('defaultParagraphSeparator', false, 'p');
    document.execCommand('styleWithCSS', false, 'false');
    document.execCommand(command, false, arg);
    emit();
    refreshActive();
  };

  const toggleBlock = (tag: 'h2' | 'h3' | 'blockquote') => {
    exec('formatBlock', active.block === tag ? 'p' : tag);
  };

  const clearFormatting = () => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    document.execCommand('removeFormat');
    document.execCommand('unlink');
    document.execCommand('formatBlock', false, 'p');
    // run the whole document through the cleaner so nothing stray survives
    el.innerHTML = cleanHtml(el.innerHTML) || '<p><br></p>';
    emit();
    refreshActive();
  };

  const openLink = () => {
    const sel = window.getSelection();
    if (selectionInEditor() && sel) {
      savedRange.current = sel.getRangeAt(0).cloneRange();
      const anchor = sel.anchorNode instanceof Element ? sel.anchorNode : sel.anchorNode?.parentElement;
      const existing = anchor?.closest('a');
      setLinkUrl(existing?.getAttribute('href') || '');
    } else {
      savedRange.current = null;
      setLinkUrl('');
    }
    setLinkOpen(true);
  };

  const applyLink = () => {
    const el = editorRef.current;
    if (!el) return;
    let url = linkUrl.trim();
    if (!url) { setLinkOpen(false); return; }
    if (!/^(https?:|mailto:|tel:|\/|#)/i.test(url)) url = `https://${url}`;
    el.focus();
    const sel = window.getSelection();
    if (savedRange.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedRange.current);
    }
    if (sel && sel.isCollapsed) {
      document.execCommand('insertHTML', false, `<a href="${url.replace(/"/g, '&quot;')}">${url.replace(/</g, '&lt;')}</a>`);
    } else {
      document.execCommand('createLink', false, url);
    }
    el.innerHTML = cleanHtml(el.innerHTML) || '<p><br></p>';
    setLinkOpen(false);
    emit();
  };

  const removeLink = () => {
    exec('unlink');
    setLinkOpen(false);
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault();
    const html = event.clipboardData.getData('text/html');
    const text = event.clipboardData.getData('text/plain');
    let cleaned = '';
    if (html && html.trim()) cleaned = cleanPastedHtml(html);
    if (!cleaned.trim() && text) cleaned = plainTextToHtml(text);
    if (!cleaned.trim()) return;

    // A single short paragraph pastes inline, so it merges into the current sentence
    const single = cleaned.match(/^<p>((?:(?!<\/?p>)[\s\S])*)<\/p>$/);
    document.execCommand('insertHTML', false, single ? single[1] : cleaned);
    emit();
    setNotice('Pasted and matched to your site’s style');
    window.setTimeout(() => setNotice(null), 2500);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const mod = event.ctrlKey || event.metaKey;
    if (mod && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openLink();
    }
    // Typing a markdown-like "- " or "1. " at the start of a line turns it into a list
    if (event.key === ' ' && !mod) {
      const sel = window.getSelection();
      const node = sel?.anchorNode;
      if (sel && node && node.nodeType === Node.TEXT_NODE && sel.anchorOffset <= 3) {
        const text = (node.textContent || '').slice(0, sel.anchorOffset);
        const parent = node.parentElement;
        if (parent && parent.tagName === 'P') {
          if (text === '-' || text === '*' || text === '•') {
            event.preventDefault();
            node.textContent = (node.textContent || '').slice(sel.anchorOffset);
            exec('insertUnorderedList');
          } else if (/^1[.)]$/.test(text)) {
            event.preventDefault();
            node.textContent = (node.textContent || '').slice(sel.anchorOffset);
            exec('insertOrderedList');
          } else if (text === '##') {
            event.preventDefault();
            node.textContent = (node.textContent || '').slice(sel.anchorOffset);
            exec('formatBlock', 'h2');
          } else if (text === '###') {
            event.preventDefault();
            node.textContent = (node.textContent || '').slice(sel.anchorOffset);
            exec('formatBlock', 'h3');
          }
        }
      }
    }
  };

  const handleBlur = () => {
    const el = editorRef.current;
    if (!el) return;
    // Normalize anything the browser added (divs, spans, inline styles)
    const cleaned = cleanHtml(el.innerHTML);
    if (cleaned !== el.innerHTML) {
      el.innerHTML = cleaned || '<p><br></p>';
    }
    emit();
  };

  const btn = (isActive: boolean) =>
    `inline-flex h-9 min-w-9 items-center justify-center rounded-md px-2 text-sm font-semibold transition-colors ${
      isActive ? 'bg-[#1a36e8] text-white' : 'text-gray-700 hover:bg-gray-100'
    }`;

  const Divider = () => <span aria-hidden="true" className="mx-1 h-5 w-px bg-gray-200" />;

  return (
    <div className="mt-2">
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white focus-within:border-[#1a36e8] focus-within:ring-4 focus-within:ring-[#1a36e8]/10">
        <div
          role="toolbar"
          aria-label={`${label} formatting`}
          className="sticky top-0 z-10 flex flex-wrap items-center gap-0.5 border-b border-gray-200 bg-gray-50/95 px-2 py-1.5 backdrop-blur"
          onMouseDown={(e) => { if ((e.target as HTMLElement).tagName !== 'INPUT') e.preventDefault(); }}
        >
          <button type="button" className={btn(active.block === 'h2')} onClick={() => toggleBlock('h2')} title="Heading" aria-pressed={active.block === 'h2'}>H2</button>
          <button type="button" className={btn(active.block === 'h3')} onClick={() => toggleBlock('h3')} title="Subheading" aria-pressed={active.block === 'h3'}>H3</button>
          <button type="button" className={btn(active.block === 'p')} onClick={() => exec('formatBlock', 'p')} title="Normal paragraph" aria-pressed={active.block === 'p'}>
            <Icon d="M13 4v16M17 4v16M19 4H9.5a4.5 4.5 0 000 9H13" />
          </button>
          <Divider />
          <button type="button" className={btn(active.bold)} onClick={() => exec('bold')} title="Bold (Ctrl+B)" aria-pressed={active.bold}>
            <span className="font-extrabold">B</span>
          </button>
          <button type="button" className={btn(active.italic)} onClick={() => exec('italic')} title="Italic (Ctrl+I)" aria-pressed={active.italic}>
            <span className="font-serif italic">I</span>
          </button>
          <button type="button" className={btn(active.underline)} onClick={() => exec('underline')} title="Underline (Ctrl+U)" aria-pressed={active.underline}>
            <span className="underline">U</span>
          </button>
          <Divider />
          <button type="button" className={btn(active.ul)} onClick={() => exec('insertUnorderedList')} title="Bulleted list" aria-pressed={active.ul}>
            <Icon><line x1="9" y1="6" x2="20" y2="6" /><line x1="9" y1="12" x2="20" y2="12" /><line x1="9" y1="18" x2="20" y2="18" /><circle cx="4.5" cy="6" r="1" /><circle cx="4.5" cy="12" r="1" /><circle cx="4.5" cy="18" r="1" /></Icon>
          </button>
          <button type="button" className={btn(active.ol)} onClick={() => exec('insertOrderedList')} title="Numbered list" aria-pressed={active.ol}>
            <Icon><line x1="10" y1="6" x2="21" y2="6" /><line x1="10" y1="12" x2="21" y2="12" /><line x1="10" y1="18" x2="21" y2="18" /><path d="M4 6h1v4M4 10h2M4 14h2l-2 3h2" /></Icon>
          </button>
          <button type="button" className={btn(active.block === 'blockquote')} onClick={() => toggleBlock('blockquote')} title="Quote" aria-pressed={active.block === 'blockquote'}>
            <Icon d="M10 11H6a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 011 1v6c0 2-1 3-3 4M20 11h-4a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 011 1v6c0 2-1 3-3 4" />
          </button>
          <Divider />
          <button type="button" className={btn(active.link || linkOpen)} onClick={openLink} title="Link (Ctrl+K)" aria-pressed={active.link}>
            <Icon d="M10 13a5 5 0 007.07 0l3-3a5 5 0 00-7.07-7.07l-1.5 1.5M14 11a5 5 0 00-7.07 0l-3 3a5 5 0 007.07 7.07l1.5-1.5" />
          </button>
          <Divider />
          <button type="button" className={btn(false)} onClick={() => exec('undo')} title="Undo (Ctrl+Z)">
            <Icon d="M3 7v6h6M3 13a9 9 0 109-9 9 9 0 00-6.7 3" />
          </button>
          <button type="button" className={btn(false)} onClick={() => exec('redo')} title="Redo (Ctrl+Shift+Z)">
            <Icon d="M21 7v6h-6M21 13a9 9 0 11-9-9 9 9 0 016.7 3" />
          </button>
          <button type="button" className={`${btn(false)} ml-auto text-xs`} onClick={clearFormatting} title="Remove all formatting">
            Clear formatting
          </button>
        </div>

        {linkOpen && (
          <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 bg-white px-3 py-2">
            <label className="sr-only" htmlFor="rte-link">Link address</label>
            <input
              id="rte-link"
              autoFocus
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') { e.preventDefault(); applyLink(); }
                if (e.key === 'Escape') setLinkOpen(false);
              }}
              placeholder="https://example.com"
              className="min-w-0 flex-1 rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-[#1a36e8] focus:outline-none"
            />
            <button type="button" onClick={applyLink} className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-white hover:bg-[#1a36e8]">Apply</button>
            {active.link && <button type="button" onClick={removeLink} className="rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-red-300 hover:text-red-600">Remove link</button>}
            <button type="button" onClick={() => setLinkOpen(false)} className="px-2 py-2 text-xs font-semibold text-gray-500 hover:text-gray-800">Cancel</button>
          </div>
        )}

        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-label={label}
          data-empty={empty}
          data-placeholder={placeholder}
          spellCheck
          onInput={emit}
          onBlur={handleBlur}
          onPaste={handlePaste}
          onKeyDown={handleKeyDown}
          onKeyUp={refreshActive}
          onMouseUp={refreshActive}
          className="rich-content rich-content-editor min-h-64 max-h-[70vh] overflow-y-auto px-6 py-5 outline-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 bg-gray-50 px-4 py-2 text-xs text-gray-600">
          <span>{counts.words} {counts.words === 1 ? 'word' : 'words'} · {counts.chars} characters</span>
          <span aria-live="polite" className={notice ? 'font-medium text-[#1a36e8]' : ''}>
            {notice ?? 'Pasted text is cleaned to match your site. Tip: type “## ” for a heading or “- ” for a list.'}
          </span>
        </div>
      </div>
    </div>
  );
};
