import { marked } from 'marked';
import { PostWithRelations } from '@/repositories/interfaces';
import { postRepository } from '@/repositories/post.repository';
import { Article } from '@/types/article';
import { normalizeSlug } from '@/lib/slug';

export class PostService {
    private mapToArticle(post: PostWithRelations): Article {
        try {
            if (!post) throw new Error('Post object is undefined');
            if (!post.author) throw new Error(`Post ${post.id} missing author`);
            if (!post.category) throw new Error(`Post ${post.id} missing category`);

            // Explicit safety for fields that might cause .replace issues if missing
            const title = String(post.title || '');
            const slug = String(post.slug || '');
            const excerpt = String(post.excerpt || '');
            const rawContent = String(post.content || '');

            // Setup marked with custom renderer to extract headings
            const toc: { id: string; text: string; level: number }[] = [];
            const renderer = new marked.Renderer();

            renderer.heading = ({ text, depth, raw }) => {
                if (depth === 2 || depth === 3) {
                    const cleanText = (text || raw).replace(/^#+\s*/, '').trim();
                    const id = (raw || cleanText)
                        .toLowerCase()
                        .replace(/^#+\s*/, '')
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .replace(/[^\w\s-]/g, "")
                        .replace(/\s+/g, "-");

                    toc.push({ id, text: cleanText, level: depth });
                    return `<h${depth} id="${id}">${cleanText}</h${depth}>`;
                }
                return `<h${depth}>${text}</h${depth}>`;
            };

            renderer.code = ({ text, lang }) => {
                const language = (lang || 'code').toLowerCase();
                const displayLang = language.toUpperCase();
                return `
                <div class="rounded-xl border border-slate-700 bg-[#0F172A] text-slate-100 overflow-hidden my-6 not-prose box-border shadow-none" data-code-block="true" style="transform: translateZ(0); -webkit-backface-visibility: hidden; backface-visibility: hidden;">
                    <div class="bg-slate-800/80 px-4 py-2.5 flex justify-between items-center text-xs font-mono text-slate-300 border-b border-slate-700 select-none">
                        <div class="flex items-center gap-2.5">
                            <div class="flex items-center gap-1.5 opacity-80">
                                <span class="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                                <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                            </div>
                            <span class="font-bold tracking-wider text-[11px] text-slate-300 ml-1 font-mono">${displayLang}</span>
                        </div>
                        <button type="button" class="copy-code-btn hover:bg-slate-700 px-2.5 py-1 rounded transition-colors text-slate-300 hover:text-white flex items-center gap-1.5 text-xs font-mono cursor-pointer" onclick="navigator.clipboard.writeText(this.closest('.not-prose').querySelector('code').textContent || '').then(()=>{const s=this.querySelector('span');const prev=s.textContent;s.textContent='Copied!';setTimeout(()=>{s.textContent=prev;},2000);})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                            <span>Copy</span>
                        </button>
                    </div>
                    <div class="p-4 font-mono text-sm leading-relaxed overflow-x-auto text-slate-100 bg-[#0F172A]">
                        <pre class="p-0 m-0 bg-transparent border-0 font-mono text-sm text-slate-100 leading-relaxed"><code class="language-${language}">${text}</code></pre>
                    </div>
                </div>`;
            };

            // Parse Markdown to HTML with the custom renderer
            const content = marked.parse(rawContent, { renderer }) as string;

            return {
                id: post.id.toString(),
                title: title,
                slug: slug,
                excerpt: excerpt,
                content: content,
                thumbnail: post.thumbnail || '/images/placeholder.jpg',
                author: {
                    name: post.author.name || 'Anonymous',
                    avatar: post.author.avatar || '',
                    username: post.author.username || 'anonymous',
                },
                tags: post.category.name ? [post.category.name] : [],
                publishedAt: (post.publishedAt || new Date()).toISOString(),
                readTime: post.readTime || 5,
                views: post.views || 0,
                comments: post.comments || 0,
                bookmarks: post.bookmarks || 0,
                series: post.series ? {
                    id: post.series.id.toString(),
                    title: post.series.title,
                    slug: post.series.slug,
                    articles: post.series.posts.map(p => ({
                        id: p.id.toString(),
                        title: p.title,
                        slug: p.slug,
                    })),
                } : undefined,
                tableOfContents: toc,
            };
        } catch (err) {
            console.error(`[Service] Error mapping post ${post?.id}:`, err);
            throw err;
        }
    }

    async getAllPosts(): Promise<Article[]> {
        const posts = await postRepository.findAll();

        return posts.map((post) => {
            try {
                return this.mapToArticle(post);
            } catch (err) {
                console.error(`[Service] Mapping failed for post:`, err);
                throw err;
            }
        });
    }

    async getPostBySlug(slug: string): Promise<Article | null> {
        const normalizedSlug = normalizeSlug(slug);
        try {
            const post = await postRepository.findBySlug(normalizedSlug);
            if (post) return this.mapToArticle(post);
        } catch (err) {
            console.error(`[Service] findBySlug error for "${normalizedSlug}":`, err);
        }

        // Fallback to fullArticle or mockArticles
        try {
            const { fullArticle } = await import('@/data/mock-article-detail');
            if (normalizeSlug(fullArticle.slug) === normalizedSlug) {
                return fullArticle;
            }
            const { mockArticles } = await import('@/data/mock-articles');
            const match = mockArticles.find(a => normalizeSlug(a.slug) === normalizedSlug);
            if (match) return match;
        } catch {
            // Ignore mock import error
        }

        return null;
    }

    async getPostsByCategory(slug: string): Promise<Article[]> {
        const normalizedSlug = normalizeSlug(slug);
        try {
            const posts = await postRepository.findByCategory(normalizedSlug);
            return posts.map((p) => this.mapToArticle(p));
        } catch (error) {
            console.error(`[Service] Error in findByCategory for "${normalizedSlug}":`, error);
            throw error;
        }
    }

    async getPostsByAuthor(username: string): Promise<Article[]> {
        const posts = await postRepository.findByAuthor(username);
        return posts.map((p) => this.mapToArticle(p));
    }
}

export const postService = new PostService();
