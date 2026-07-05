'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

interface ContentSection {
  heading: string;
  contentHtml: string;
  imageUrl?: string;
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  summary: string;
  intro: string;
  contentSections: ContentSection[];
  imageUrl: string;
  bannerImageUrl: string;
  readTime: string;
  featured: boolean;
  isPublished: boolean;
  publishedAt: string | null;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  canonicalUrl: string;
  metaRobots: string;
}

type ImageFieldKey = 'imageUrl' | 'bannerImageUrl';

const emptySection: ContentSection = {
  heading: '',
  contentHtml: '<p></p>',
  imageUrl: '',
};

const emptyBlog: Omit<BlogPost, 'id'> = {
  title: '',
  slug: '',
  category: '',
  tags: [],
  summary: '',
  intro: '',
  contentSections: [],
  imageUrl: '',
  bannerImageUrl: '',
  readTime: '',
  featured: false,
  isPublished: false,
  publishedAt: null,
  seoTitle: '',
  seoDescription: '',
  seoKeywords: '',
  canonicalUrl: '',
  metaRobots: 'index, follow',
};

function classNames(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeSection(section: Partial<ContentSection> & { items?: string[] }) {
  if (section.contentHtml) {
    return {
      heading: section.heading || '',
      contentHtml: section.contentHtml,
      imageUrl: section.imageUrl || '',
    };
  }

  const items = section.items || [];
  return {
    heading: section.heading || '',
    contentHtml: items.length
      ? items.map((item) => `<p>${escapeHtml(item)}</p>`).join('')
      : '<p></p>',
    imageUrl: section.imageUrl || '',
  };
}

function syncSelectionWithEditor(editor: HTMLDivElement) {
  editor.focus();
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;

  const range = selection.getRangeAt(0);
  if (!editor.contains(range.commonAncestorContainer)) return null;

  return range;
}

export const BlogAdminManager: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Omit<BlogPost, 'id'>>(emptyBlog);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<ImageFieldKey | null>(null);
  const [uploadingSectionIndex, setUploadingSectionIndex] = useState<number | null>(null);
  const [primaryKeyword, setPrimaryKeyword] = useState('');
  const [secondaryKeywords, setSecondaryKeywords] = useState('');
  const editorRefs = useRef<Array<HTMLDivElement | null>>([]);
  const editorHtmlCache = useRef<Record<number, string>>({});

  const selectedPost = useMemo(
    () => posts.find((post) => post.id === selectedId) ?? null,
    [posts, selectedId]
  );

  useEffect(() => {
    void fetchPosts();
  }, []);

  useEffect(() => {
    if (selectedPost) {
      setFormState({
        title: selectedPost.title,
        slug: selectedPost.slug,
        category: selectedPost.category,
        tags: selectedPost.tags,
        summary: selectedPost.summary,
        intro: selectedPost.intro,
        contentSections: selectedPost.contentSections.map((section) => normalizeSection(section)),
        imageUrl: selectedPost.imageUrl,
        bannerImageUrl: selectedPost.bannerImageUrl,
        readTime: selectedPost.readTime,
        featured: selectedPost.featured,
        isPublished: selectedPost.isPublished,
        publishedAt: selectedPost.publishedAt,
        seoTitle: selectedPost.seoTitle,
        seoDescription: selectedPost.seoDescription,
        seoKeywords: selectedPost.seoKeywords,
        canonicalUrl: selectedPost.canonicalUrl,
        metaRobots: selectedPost.metaRobots,
      });

      const keywordsList = selectedPost.seoKeywords.split(',').map((k) => k.trim()).filter(Boolean);
      setPrimaryKeyword(keywordsList[0] || '');
      setSecondaryKeywords(keywordsList.slice(1).join(', '));
    } else {
      setFormState(emptyBlog);
      setPrimaryKeyword('');
      setSecondaryKeywords('');
      editorRefs.current = [];
    }
  }, [selectedPost]);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/admin/blogs');
      if (!response.ok) {
        throw new Error(await response.text());
      }
      const data = await response.json();
      setPosts(data.posts);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (text: string): string =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/-+/g, '-');

  const handleTitleChange = (title: string) => {
    setFormState((prev) => {
      const slug = generateSlug(title);
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://drkshiteezpuri.com';
      return {
        ...prev,
        title,
        slug,
        seoTitle: title,
        canonicalUrl: `${origin}/blogs/${slug}`,
      };
    });
  };

  const handleSlugChange = (slugValue: string) => {
    const formattedSlug = generateSlug(slugValue);
    setFormState((prev) => {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://drkshiteezpuri.com';
      return {
        ...prev,
        slug: formattedSlug,
        canonicalUrl: `${origin}/blogs/${formattedSlug}`,
      };
    });
  };

  const handleSummaryChange = (summary: string) => {
    setFormState((prev) => ({
      ...prev,
      summary,
      seoDescription: summary,
    }));
  };

  const handlePublishChange = (checked: boolean) => {
    setFormState((prev) => ({
      ...prev,
      isPublished: checked,
      metaRobots: checked ? 'index, follow' : 'noindex, nofollow',
    }));
  };

  const handleChange = (key: keyof Omit<BlogPost, 'id'>, value: string | boolean | string[]) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
  };

  const handleSectionChange = (index: number, field: keyof ContentSection, value: string) => {
    setFormState((prev) => {
      const sections = [...prev.contentSections];
      sections[index] = sections[index] || emptySection;
      sections[index] = { ...sections[index], [field]: value };
      return { ...prev, contentSections: sections };
    });
  };

  const insertBlockHtml = (index: number, html: string) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    editor.focus();
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || !editor.contains(selection.anchorNode)) {
      editor.insertAdjacentHTML('beforeend', html);
      syncEditorToState(index);
      return;
    }

    const range = selection.getRangeAt(0);
    const template = document.createElement('template');
    template.innerHTML = html;
    const fragment = template.content;
    range.deleteContents();
    range.insertNode(fragment);
    editor.normalize();
    syncEditorToState(index);
  };

  const syncEditorToState = (index: number) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    const html = editor.innerHTML || '<p></p>';
    editorHtmlCache.current[index] = html;
    handleSectionChange(index, 'contentHtml', html);
  };

  const handleAddSection = () => {
    setFormState((prev) => ({
      ...prev,
      contentSections: [...prev.contentSections, emptySection],
    }));
  };

  const handleRemoveSection = (index: number) => {
    setFormState((prev) => ({
      ...prev,
      contentSections: prev.contentSections.filter((_, idx) => idx !== index),
    }));
  };

  const insertEditorHtml = (index: number, html: string) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    editor.focus();

    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      if (editor.contains(range.commonAncestorContainer)) {
        range.deleteContents();
        const template = document.createElement('template');
        template.innerHTML = html;
        range.insertNode(template.content);
        editor.normalize();
        syncEditorToState(index);
        return;
      }
    }

    editor.insertAdjacentHTML('beforeend', html);
    syncEditorToState(index);
  };

  const execEditorCommand = (index: number, command: string, value?: string) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    editor.focus();

    const beforeHtml = editor.innerHTML;
    const selection = window.getSelection();
    const selectionIsInsideEditor = Boolean(
      selection &&
        selection.rangeCount > 0 &&
        editor.contains(selection.anchorNode)
    );

    window.requestAnimationFrame(() => {
      if (!selectionIsInsideEditor) {
        const range = document.createRange();
        const targetNode = editor.lastChild || editor;
        range.selectNodeContents(targetNode);
        range.collapse(false);

        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }

      try {
        if (command === 'insertUnorderedList') {
          document.execCommand('insertUnorderedList', false, undefined);
        } else if (command === 'insertOrderedList') {
          document.execCommand('insertOrderedList', false, undefined);
        } else if (command === 'formatBlock' && value === 'p') {
          document.execCommand('formatBlock', false, '<p>');
        } else {
          document.execCommand(command, false, value);
        }
      } catch (error) {
        console.warn('Rich text formatting command failed:', error);
      }

      window.setTimeout(() => {
        editor.normalize();
        if (!editor.innerHTML.trim()) {
          editor.innerHTML = '<p></p>';
        }

        if (editor.innerHTML === beforeHtml) {
          if (command === 'insertUnorderedList') {
            insertEditorHtml(index, '<ul><li><br></li></ul>');
          } else if (command === 'insertOrderedList') {
            insertEditorHtml(index, '<ol><li><br></li></ol>');
          } else if (command === 'formatBlock' && value === 'p') {
            insertEditorHtml(index, '<p><br></p>');
          }
          return;
        }

        syncEditorToState(index);
      }, 0);
    });
  };

  const handleEditorPaste = (index: number, event: React.ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault();
    const text = event.clipboardData.getData('text/plain');
    document.execCommand('insertText', false, text);
    window.setTimeout(() => syncEditorToState(index), 0);
  };

  const handleSectionImageUpload = async (index: number, file: File) => {
    setError(null);
    setUploadingSectionIndex(index);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/admin/blog-images', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const data = await response.json();
      handleSectionChange(index, 'imageUrl', data.image.imageUrl);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploadingSectionIndex(null);
    }
  };

  const handleSelectPost = (id: string) => setSelectedId(id);
  const handleNewPost = () => setSelectedId(null);

  const handleImageUpload = async (field: ImageFieldKey, file: File) => {
    setError(null);
    setUploadingField(field);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/admin/blog-images', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const data = await response.json();
      handleChange(field, data.image.imageUrl);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploadingField(null);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);

    try {
      const combinedKeywords = [
        primaryKeyword.trim(),
        ...secondaryKeywords.split(',').map((k) => k.trim()).filter(Boolean),
      ].filter(Boolean).join(', ');

      const payload = {
        ...formState,
        tags: formState.tags.filter(Boolean),
        seoKeywords: combinedKeywords,
        metaRobots: formState.isPublished ? 'index, follow' : 'noindex, nofollow',
        contentSections: formState.contentSections.map((section) => ({
          heading: section.heading,
          contentHtml: section.contentHtml || '<p></p>',
          imageUrl: section.imageUrl || '',
        })),
      };

      const url = selectedId ? `/api/admin/blogs/${selectedId}` : '/api/admin/blogs';
      const method = selectedId ? 'PUT' : 'POST';
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      await fetchPosts();
      setSelectedId(null);
      setFormState(emptyBlog);
      setPrimaryKeyword('');
      setSecondaryKeywords('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedId) return;
    setSaving(true);
    setError(null);

    try {
      const response = await fetch(`/api/admin/blogs/${selectedId}`, { method: 'DELETE' });
      if (!response.ok) {
        throw new Error(await response.text());
      }

      await fetchPosts();
      setSelectedId(null);
      setFormState(emptyBlog);
      setPrimaryKeyword('');
      setSecondaryKeywords('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-[320px_1fr]">
      <div className="space-y-6 rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#1a36e8]">Blog list</p>
            <h2 className="text-xl font-semibold text-[#0f172a]">Existing posts</h2>
          </div>
          <button type="button" onClick={handleNewPost} className="rounded-full bg-[#1a36e8] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1226c7]">
            New Post
          </button>
        </div>

        {loading ? (
          <div className="p-6 text-gray-500">Loading posts...</div>
        ) : error ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">{error}</div>
        ) : posts.length === 0 ? (
          <div className="p-6 text-gray-500">No blog posts found.</div>
        ) : (
          <div className="space-y-3">
            {posts.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => handleSelectPost(post.id)}
                className={classNames(
                  'w-full rounded-3xl border px-4 py-4 text-left transition',
                  selectedId === post.id ? 'border-[#1a36e8] bg-[#eff6ff]' : 'border-gray-200 bg-white hover:border-gray-300'
                )}
              >
                <p className="font-semibold text-[#111827]">{post.title}</p>
                <p className="mt-1 text-sm text-gray-500">
                  {post.category}
                  {post.category && post.readTime ? ' · ' : ''}
                  {post.readTime}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm">
        <div className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gray-500">Blog editor</p>
              <h2 className="text-2xl font-semibold text-[#111827]">{selectedId ? 'Edit post' : 'Create new post'}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {selectedId && (
                <button type="button" onClick={handleDelete} disabled={saving} className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 disabled:opacity-50">
                  Delete
                </button>
              )}
              <button type="button" onClick={handleSave} disabled={saving || uploadingField !== null} className="rounded-full bg-[#1a36e8] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1226c7] disabled:opacity-50">
                {saving ? 'Saving...' : 'Save post'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1fr]">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Title</span>
              <input value={formState.title} onChange={(e) => handleTitleChange(e.target.value)} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Slug</span>
              <input value={formState.slug} onChange={(e) => handleSlugChange(e.target.value)} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="post-title-url" />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1fr]">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Category</span>
              <input value={formState.category} onChange={(e) => handleChange('category', e.target.value)} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Read time</span>
              <input value={formState.readTime} onChange={(e) => handleChange('readTime', e.target.value)} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="5 min read" />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1fr]">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Featured</span>
              <div className="mt-2 flex items-center gap-3">
                <input type="checkbox" checked={formState.featured} onChange={(e) => handleChange('featured', e.target.checked)} className="h-5 w-5 rounded border-gray-300 text-[#1a36e8] focus:ring-[#1a36e8]" />
                <span className="text-sm text-gray-600">Show on index page</span>
              </div>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Published</span>
              <div className="mt-2 flex items-center gap-3">
                <input type="checkbox" checked={formState.isPublished} onChange={(e) => handlePublishChange(e.target.checked)} className="h-5 w-5 rounded border-gray-300 text-[#1a36e8] focus:ring-[#1a36e8]" />
                <span className="text-sm text-gray-600">Make this blog live</span>
              </div>
            </label>
          </div>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Tags</span>
            <input value={formState.tags.join(', ')} onChange={(e) => handleChange('tags', e.target.value.split(',').map((tag) => tag.trim()))} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="orthopedics, recovery, sport" />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Summary</span>
            <textarea value={formState.summary} onChange={(e) => handleSummaryChange(e.target.value)} rows={3} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Intro paragraph</span>
            <textarea value={formState.intro} onChange={(e) => handleChange('intro', e.target.value)} rows={4} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" />
          </label>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1fr]">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Banner image URL</span>
              <input value={formState.bannerImageUrl} onChange={(e) => handleChange('bannerImageUrl', e.target.value)} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="/images/blog-banner.jpg" />
              <div className="mt-3 space-y-2">
                <input type="file" accept="image/jpeg,image/png" onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) {
                    void handleImageUpload('bannerImageUrl', file);
                    event.target.value = '';
                  }
                }} disabled={saving || uploadingField === 'bannerImageUrl'} className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-full file:border-0 file:bg-[#1a36e8] file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-[#1226c7] disabled:opacity-50" />
                {formState.bannerImageUrl && <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white"><img src={formState.bannerImageUrl} alt="Banner preview" className="h-40 w-full object-cover" /></div>}
              </div>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Card image URL</span>
              <input value={formState.imageUrl} onChange={(e) => handleChange('imageUrl', e.target.value)} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="/images/blog.jpg" />
              <div className="mt-3 space-y-2">
                <input type="file" accept="image/jpeg,image/png" onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) {
                    void handleImageUpload('imageUrl', file);
                    event.target.value = '';
                  }
                }} disabled={saving || uploadingField === 'imageUrl'} className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-full file:border-0 file:bg-[#1a36e8] file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-[#1226c7] disabled:opacity-50" />
                {formState.imageUrl && <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white"><img src={formState.imageUrl} alt="Card preview" className="h-40 w-full object-cover" /></div>}
              </div>
            </label>
          </div>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Featured SEO title (Automated)</span>
            <input value={formState.seoTitle} onChange={(e) => handleChange('seoTitle', e.target.value)} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="Orthopedic blog title for search engines" />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">SEO description (Automated)</span>
            <textarea value={formState.seoDescription} onChange={(e) => handleChange('seoDescription', e.target.value)} rows={3} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" />
          </label>

          <div className="grid grid-cols-1 gap-4 rounded-3xl border border-blue-100/50 bg-blue-50/30 p-5 xl:grid-cols-[1fr_1fr]">
            <label className="block">
              <span className="text-sm font-semibold text-gray-700">Primary SEO Keyword</span>
              <p className="mt-1 text-xs text-gray-500">Specify exactly one primary keyword target for this post.</p>
              <input value={primaryKeyword} onChange={(e) => setPrimaryKeyword(e.target.value)} className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="Primary keyword" />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-gray-700">Secondary SEO Keywords</span>
              <p className="mt-1 text-xs text-gray-500">Add additional secondary keywords (comma-separated, no more than 4).</p>
              <input value={secondaryKeywords} onChange={(e) => setSecondaryKeywords(e.target.value)} className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="keyword 2, keyword 3, keyword 4" />
            </label>
          </div>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Canonical URL (Automated)</span>
            <input value={formState.canonicalUrl} onChange={(e) => handleChange('canonicalUrl', e.target.value)} className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="https://example.com/blog/post-title" />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Meta Robots (Automated)</span>
            <input value={formState.isPublished ? 'index, follow' : 'noindex, nofollow'} readOnly className="mt-2 w-full cursor-not-allowed rounded-3xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500 outline-none" />
          </label>

          <div className="grid grid-cols-1 gap-4">
            <div className="rounded-3xl border border-gray-200 bg-[#f8fafc] p-6 space-y-4">
              <div>
                <h3 className="text-base font-semibold text-gray-900">Content section editor</h3>
                <p className="mt-1 text-sm text-gray-500">Use the toolbar to add richer formatting. Content is stored as editable HTML instead of forced bullets.</p>
              </div>

              {formState.contentSections.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-gray-200 bg-white p-8 text-center text-gray-500">
                  No sections added yet. Click &quot;Add Section&quot; below to begin.
                </div>
              ) : (
                <div className="space-y-6">
                  {formState.contentSections.map((section, idx) => (
                    <div key={idx} className="relative space-y-4 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#1a36e8]">Section {idx + 1}</span>
                        <button type="button" onClick={() => handleRemoveSection(idx)} className="text-xs font-semibold text-red-600 transition hover:text-red-800">
                          Remove Section
                        </button>
                      </div>

                      <label className="block">
                        <span className="text-sm font-medium text-gray-700">Section Heading</span>
                        <input value={section.heading} onChange={(e) => handleSectionChange(idx, 'heading', e.target.value)} className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="Section heading" />
                      </label>

                      <div className="block">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-sm font-medium text-gray-700">Body content</span>
                          <div className="flex flex-wrap gap-2">
                            {[
                              { command: 'bold', label: 'Bold' },
                              { command: 'italic', label: 'Italic' },
                              { command: 'underline', label: 'Underline' },
                              { command: 'insertUnorderedList', label: 'Bullets' },
                              { command: 'insertOrderedList', label: 'Numbered' },
                              { command: 'formatBlock', value: 'p', label: 'Paragraph' },
                              { command: 'removeFormat', label: 'Clear' },
                            ].map(({ command, label, value }) => (
                              <button
                                key={command}
                                type="button"
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={() => execEditorCommand(idx, command, value)}
                                className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-700 hover:border-[#1a36e8] hover:text-[#1a36e8]"
                              >
                                {label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div
                          ref={(node) => {
                            editorRefs.current[idx] = node;
                          }}
                          contentEditable
                          suppressContentEditableWarning
                          onInput={(event) => {
                            const html = (event.currentTarget as HTMLDivElement).innerHTML;
                            editorHtmlCache.current[idx] = html;
                          }}
                          onBlur={() => syncEditorToState(idx)}
                          onPaste={(event) => handleEditorPaste(idx, event)}
                          className="prose prose-sm prose-slate mt-2 min-h-40 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#1a36e8] prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-1 prose-ul:list-disc prose-ol:list-decimal prose-ul:pl-6 prose-ol:pl-6 prose-li:marker:text-gray-500"
                          role="textbox"
                          aria-label={`Section ${idx + 1} content editor`}
                          dangerouslySetInnerHTML={{ __html: section.contentHtml || '<p></p>' }}
                        />
                        <p className="mt-2 text-xs text-gray-500">
                          Paste text here, then use the toolbar for formatting. This prevents everything turning into bullet rows.
                        </p>
                        <div className="mt-4 rounded-2xl border border-dashed border-gray-200 bg-white p-4">
                          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">Preview</p>
                          <div
                            className="prose prose-sm max-w-none text-gray-600 prose-headings:text-[#111827] prose-a:text-[#1a36e8] prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-1 prose-ul:list-disc prose-ol:list-decimal prose-ul:pl-6 prose-ol:pl-6"
                            dangerouslySetInnerHTML={{ __html: section.contentHtml || '<p></p>' }}
                          />
                        </div>
                      </div>

                      <div className="border-t border-gray-100 pt-4">
                        <label className="block">
                          <span className="text-sm font-medium text-gray-700">Section Image URL (Optional)</span>
                          <input value={section.imageUrl || ''} onChange={(e) => handleSectionChange(idx, 'imageUrl', e.target.value)} className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-[#1a36e8] focus:outline-none" placeholder="/images/section-img.jpg" />
                        </label>
                        <div className="mt-3 space-y-2">
                          <input type="file" accept="image/jpeg,image/png" onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) {
                              void handleSectionImageUpload(idx, file);
                              event.target.value = '';
                            }
                          }} disabled={saving || uploadingSectionIndex === idx} className="block w-full text-xs text-gray-600 file:mr-4 file:rounded-full file:border-0 file:bg-[#1a36e8]/10 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#1a36e8] hover:file:bg-[#1a36e8]/20 disabled:opacity-50" />
                          {section.imageUrl && <div className="mt-3 overflow-hidden rounded-2xl border border-gray-200 bg-white"><img src={section.imageUrl} alt={`Section ${idx + 1} preview`} className="h-32 w-full object-cover" /></div>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-center pt-4">
                <button type="button" onClick={handleAddSection} className="group flex items-center gap-2 rounded-full bg-[#1a36e8] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.03] hover:bg-[#1226c7] active:scale-[0.98]">
                  <span>Add Section</span>
                </button>
              </div>
            </div>
          </div>

          {error && <div className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        </div>
      </div>
    </div>
  );
};
