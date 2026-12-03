import { MD_TYPES, pageToMarkdown, type MdType } from '../../../../lib/markdown';

const HEADERS = { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=86400' };

export async function GET(_req: Request, { params }: { params: Promise<{ type: string; slug: string }> }) {
  const { type, slug } = await params;
  if (!(type in MD_TYPES)) return new Response('Not found', { status: 404 });
  const md = pageToMarkdown(type as MdType, slug);
  return md ? new Response(md, { headers: HEADERS }) : new Response('Not found', { status: 404 });
}
