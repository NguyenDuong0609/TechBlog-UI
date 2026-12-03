import fs from "fs";
import { marked } from "marked";
import { Article } from "@/types/article";
import { SeriesItem } from "@/components/series/SeriesCard";
import { renderPost } from "./render-post";
import type { TipTapDoc } from "./editor-extensions";
import { normalizeSlug } from "./slug";
import { BLOG_DATA_SOURCE } from "./blog-data-source";

const IS_DOCKER = fs.existsSync("/.dockerenv");
const NESTJS_API_URL =
    process.env.NESTJS_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    (IS_DOCKER ? "http://host.docker.internal:3000" : "http://localhost:3000");

export interface NestAuthorResponse {
    id?: string;
    first_name?: string;
    last_name?: string;
    full_name?: string;
    username?: string;
    avatar?: string;
    avatarUrl?: string;
    postCount?: number;
}

export interface NestCategoryResponse {
    id: string;
    name: string;
    slug: string;
    description?: string | null;
    icon?: string | null;
    color?: string | null;
    postCount?: number;
}

export interface NestTagResponse {
    id: string;
    name: string;
    slug: string;
    usageCount?: number;
}

export interface NestPostResponse {
    id: string;
    title: string;
    slug: string;
    excerpt?: string;
    content?: TipTapDoc | string;
    coverImage?: string | null;
    publishedAt?: string;
    created_at?: string;
    readingTime?: number;
    viewCount?: number;
    commentCount?: number;
    reactionCount?: number;
    metaTitle?: string | null;
    metaDescription?: string | null;
    author?: NestAuthorResponse;
    category?: NestCategoryResponse | null;
    tags?: NestTagResponse[];
}

export interface NestSeriesResponse {
    id: string;
    title: string;
    slug: string;
    description?: string | null;
    coverImage?: string | null;
    postCount?: number;
    created_at?: string;
    updated_at?: string;
    author?: NestAuthorResponse;
    posts?: Array<{
        id: string;
        title: string;
        slug: string;
        readingTime?: number;
        viewCount?: number;
        order?: number;
    }>;
}

export interface SidebarData {
    trendingArticles: Array<{
        id: string;
        slug: string;
        title: string;
        author: string;
        views: string;
        rank: string;
    }>;
    trendingTopics: Array<{
        name: string;
        slug: string;
        count: number;
    }>;
    topAuthors: Array<{
        name: string;
        username: string;
        avatar: string;
        posts: number;
    }>;
}

function getCandidateUrls(pathWithQuery: string): string[] {
    const baseUrl = NESTJS_API_URL.replace(/\/+$/, "");
    const path = pathWithQuery.startsWith("/") ? pathWithQuery : `/${pathWithQuery}`;
    const urls = [`${baseUrl}${path}`];
    if (!baseUrl.includes("host.docker.internal")) {
        urls.push(`http://host.docker.internal:3000${path}`);
    }
    if (!baseUrl.includes("localhost:3000")) {
        urls.push(`http://localhost:3000${path}`);
    }
    return urls;
}

export async function fetchNestJson<T>(
    pathWithQuery: string,
): Promise<T | null> {
    const candidateUrls = getCandidateUrls(pathWithQuery);

    for (const url of candidateUrls) {
        try {
            const res = await fetch(url, { cache: "no-store" });
            if (!res.ok) continue;
            const json = await res.json();
            return (json?.data !== undefined ? json.data : json) as T;
        } catch {
            // Try next candidate URL
        }
    }

    return null;
}

function toTipTapDoc(raw: unknown): TipTapDoc | null {
    if (!raw) return null;
    if (typeof raw === "object" && !Array.isArray(raw)) {
        const obj = raw as Record<string, unknown>;
        if (obj.type === "doc") {
            return {
                type: "doc",
                content: Array.isArray(obj.content) ? (obj.content as TipTapDoc["content"]) : [],
            };
        }
    }
    if (typeof raw === "string") {
        try {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object" && parsed.type === "doc") {
                return parsed as TipTapDoc;
            }
        } catch {
            return null;
        }
    }
    return null;
}

function resolveAuthorName(author?: NestAuthorResponse): string {
    if (!author) return "ND Tech Author";
    return (
        author.full_name?.trim() ||
        [author.first_name, author.last_name].filter(Boolean).join(" ").trim() ||
        author.username ||
        "ND Tech Author"
    );
}

function resolveAuthorAvatar(author?: NestAuthorResponse): string {
    return author?.avatarUrl || author?.avatar || "";
}

function extractTags(post: NestPostResponse): string[] {
    const tags: string[] = [];
    if (post.category?.name) tags.push(post.category.name);
    if (Array.isArray(post.tags)) {
        for (const t of post.tags) {
            if (t?.name && !tags.includes(t.name)) {
                tags.push(t.name);
            }
        }
    }
    return tags;
}

export async function mapNestPostToArticle(
    post: NestPostResponse,
    renderContent = false
): Promise<Article> {
    let htmlContent: string | undefined;
    let toc: Article["tableOfContents"];

    if (renderContent) {
        const doc = toTipTapDoc(post.content);
        if (doc) {
            const rendered = await renderPost(doc);
            htmlContent = rendered.html;
            toc = rendered.toc;
        } else if (typeof post.content === "string" && post.content.trim()) {
            const trimmed = post.content.trim();
            if (trimmed.startsWith("<")) {
                htmlContent = trimmed;
                toc = [];
            } else {
                htmlContent = marked.parse(trimmed) as string;
                toc = [];
            }
        } else {
            htmlContent = "";
            toc = [];
        }
    }

    return {
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt || post.metaDescription || "",
        ...(renderContent ? { content: htmlContent, tableOfContents: toc } : {}),
        thumbnail: post.coverImage || "/images/placeholder.jpg",
        author: {
            name: resolveAuthorName(post.author),
            avatar: resolveAuthorAvatar(post.author),
            username: post.author?.username || "admin",
        },
        tags: extractTags(post),
        publishedAt: post.publishedAt || post.created_at || new Date().toISOString(),
        readTime: post.readingTime || 3,
        views: post.viewCount || 0,
        comments: post.commentCount || 0,
        bookmarks: post.reactionCount || 0,
    };
}

export interface FetchNestPostsParams {
    offset?: number;
    limit?: number;
    sort?: "newest" | "oldest" | "popular" | "trending";
    categoryId?: string;
    tag?: string;
    authorId?: string;
    search?: string;
}

export async function fetchNestPosts(
    params: FetchNestPostsParams = {}
): Promise<{ items: Article[]; count: number }> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalPosts } = await import("./local-blog-data");
        return getLocalPosts(params);
    }

    const qs = new URLSearchParams();
    if (params.offset !== undefined) qs.set("offset", String(params.offset));
    if (params.limit !== undefined) qs.set("limit", String(params.limit));
    if (params.sort) qs.set("sort", params.sort);
    if (params.categoryId) qs.set("categoryId", params.categoryId);
    if (params.tag) qs.set("tag", params.tag);
    if (params.authorId) qs.set("authorId", params.authorId);
    if (params.search) qs.set("search", params.search);

    const query = qs.toString();
    const data = await fetchNestJson<{ items: NestPostResponse[]; count: number }>(
        `/posts${query ? `?${query}` : ""}`
    );

    if (!data || !Array.isArray(data.items)) {
        return { items: [], count: 0 };
    }

    const items = await Promise.all(
        data.items.map((post) => mapNestPostToArticle(post, false))
    );
    return { items, count: data.count ?? items.length };
}

export async function fetchNestPostBySlug(slug: string): Promise<Article | null> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalPostBySlug } = await import("./local-blog-data");
        return getLocalPostBySlug(slug);
    }

    const post = await fetchNestJson<NestPostResponse>(
        `/posts/${encodeURIComponent(slug)}`
    );
    if (!post || !post.id) return null;
    return mapNestPostToArticle(post, true);
}

export async function fetchNestCategories(
    limit = 50
): Promise<NestCategoryResponse[]> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalCategories } = await import("./local-blog-data");
        return getLocalCategories(limit);
    }

    const data = await fetchNestJson<{ items: NestCategoryResponse[]; count: number }>(
        `/categories?limit=${limit}`
    );
    return Array.isArray(data?.items) ? data.items : [];
}

export async function fetchNestCategoryBySlug(
    slug: string
): Promise<NestCategoryResponse | null> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalCategoryBySlug } = await import("./local-blog-data");
        return getLocalCategoryBySlug(slug);
    }

    const direct = await fetchNestJson<NestCategoryResponse>(
        `/categories/${encodeURIComponent(slug)}`
    );
    if (direct && direct.id) return direct;

    const categories = await fetchNestCategories(100);
    const normalized = normalizeSlug(slug);
    return (
        categories.find(
            (c) =>
                normalizeSlug(c.slug) === normalized ||
                normalizeSlug(c.name) === normalized ||
                c.slug.toLowerCase().includes(normalized)
        ) ?? null
    );
}

export async function fetchNestPostsByCategory(slug: string): Promise<Article[]> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalPostsByCategory } = await import("./local-blog-data");
        return getLocalPostsByCategory(slug);
    }

    const category = await fetchNestCategoryBySlug(slug);
    if (category) {
        const { items } = await fetchNestPosts({ categoryId: category.id, limit: 100 });
        if (items.length > 0) return items;
    }

    // Fallback: match by tag slug or normalized category/tag name
    const { items: byTag } = await fetchNestPosts({ tag: normalizeSlug(slug), limit: 100 });
    if (byTag.length > 0) return byTag;

    const { items: allPosts } = await fetchNestPosts({ limit: 100 });
    const normalized = normalizeSlug(slug);
    return allPosts.filter((post) =>
        post.tags.some((t) => normalizeSlug(t).includes(normalized))
    );
}

export async function fetchNestPostsByTag(tagSlug: string): Promise<Article[]> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalPostsByTag } = await import("./local-blog-data");
        return getLocalPostsByTag(tagSlug);
    }

    const normalized = normalizeSlug(tagSlug);
    const { items } = await fetchNestPosts({ tag: normalized, limit: 100 });
    if (items.length > 0) return items;

    const { items: allPosts } = await fetchNestPosts({ limit: 100 });
    return allPosts.filter((post) =>
        post.tags.some((t) => normalizeSlug(t) === normalized)
    );
}

export interface NestAuthorPublicProfile {
    id: string;
    username: string;
    first_name: string | null;
    last_name: string | null;
    fullName: string;
    avatar: string | null;
    bio: string | null;
    headline: string | null;
    socialLinks: Record<string, string> | null;
    postCount: number;
}

export async function fetchNestAuthorProfile(
    identifier: string,
    offset = 0,
    limit = 10
): Promise<{ author: NestAuthorPublicProfile; posts: Article[]; count: number } | null> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalAuthorProfile } = await import("./local-blog-data");
        return getLocalAuthorProfile(identifier, offset, limit);
    }

    try {
        const res = await fetchNestJson<{
            author: NestAuthorPublicProfile;
            posts: { items: NestPostResponse[]; count: number };
        }>(`/authors/${encodeURIComponent(identifier)}?offset=${offset}&limit=${limit}`);
        if (!res || !res.author) return null;
        return {
            author: res.author,
            posts: await Promise.all((res.posts?.items ?? []).map((p) => mapNestPostToArticle(p, false))),
            count: res.posts?.count ?? 0,
        };
    } catch {
        return null;
    }
}

export async function fetchNestPostsByAuthor(
    usernameOrId: string
): Promise<Article[]> {
    const profile = await fetchNestAuthorProfile(usernameOrId, 0, 50);
    if (profile) {
        return profile.posts;
    }
    const { items } = await fetchNestPosts({ limit: 100 });
    const target = usernameOrId.toLowerCase();
    return items.filter(
        (post) =>
            post.author.username.toLowerCase() === target ||
            post.id === usernameOrId
    );
}

export async function fetchNestRelatedPosts(
    slug: string,
    limit = 5
): Promise<Article[]> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalRelatedPosts } = await import("./local-blog-data");
        return getLocalRelatedPosts(slug, limit);
    }

    try {
        const items = await fetchNestJson<NestPostResponse[]>(
            `/posts/${encodeURIComponent(slug)}/related?limit=${limit}`
        );
        if (!Array.isArray(items)) return [];
        return await Promise.all(items.map((p) => mapNestPostToArticle(p, false)));
    } catch {
        return [];
    }
}

export async function fetchNestPreviewByToken(
    token: string
): Promise<Article | null> {
    if (BLOG_DATA_SOURCE === "sqlite") return null;

    try {
        const post = await fetchNestJson<NestPostResponse>(
            `/posts/preview/${encodeURIComponent(token)}`
        );
        if (!post) return null;
        return mapNestPostToArticle(post, true);
    } catch {
        return null;
    }
}

export async function fetchNestPopularTags(
    limit = 10
): Promise<NestTagResponse[]> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalPopularTags } = await import("./local-blog-data");
        return getLocalPopularTags(limit);
    }

    const data = await fetchNestJson<NestTagResponse[]>(
        `/tags/popular?limit=${limit}`
    );
    return Array.isArray(data) ? data : [];
}

export async function fetchNestSeries(limit = 50): Promise<SeriesItem[]> {
    if (BLOG_DATA_SOURCE === "sqlite") {
        const { getLocalSeries } = await import("./local-blog-data");
        return getLocalSeries(limit);
    }

    const data = await fetchNestJson<{ items: NestSeriesResponse[]; total: number }>(
        `/series?limit=${limit}`
    );
    const list = Array.isArray(data?.items) ? data.items : [];

    const detailed = await Promise.all(
        list.map(async (s) => {
            const detail = await fetchNestJson<NestSeriesResponse>(
                `/series/${encodeURIComponent(s.slug)}`
            );
            const posts = Array.isArray(detail?.posts) ? detail.posts : [];
            const totalViews = posts.reduce((sum, p) => sum + (p.viewCount || 0), 0);
            const totalReadTime = posts.reduce(
                (sum, p) => sum + (p.readingTime || 3),
                0
            );

            return {
                id: s.id,
                title: s.title,
                slug: s.slug,
                description: s.description ?? null,
                createdAt: s.created_at || new Date().toISOString(),
                updatedAt: s.updated_at || s.created_at || new Date().toISOString(),
                author: {
                    id: 0,
                    name: resolveAuthorName(s.author),
                    username: s.author?.username || "admin",
                    avatar: resolveAuthorAvatar(s.author),
                },
                postCount: s.postCount ?? posts.length,
                totalViews,
                totalReadTime,
                posts: posts.map((p) => ({
                    id: p.id,
                    title: p.title,
                    slug: p.slug,
                })),
            } satisfies SeriesItem;
        })
    );

    return detailed;
}

function formatCompactNumber(value: number): string {
    if (value >= 1000) {
        return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`;
    }
    return String(value);
}

export async function fetchNestSidebarData(): Promise<SidebarData> {
    const [popularTags, allPostsRes] = await Promise.all([
        fetchNestPopularTags(8),
        fetchNestPosts({ limit: 100 }),
    ]);

    const trendingArticles = [...allPostsRes.items]
        .sort(
            (a, b) =>
                (b.views + b.bookmarks * 3 + b.comments * 2) -
                (a.views + a.bookmarks * 3 + a.comments * 2)
        )
        .slice(0, 4)
        .map((post, idx) => ({
            id: post.id,
            slug: post.slug,
            title: post.title,
            author: post.author.name,
            views: formatCompactNumber(post.views),
            rank: String(idx + 1).padStart(2, "0"),
        }));

    // Build topic counts from popular tags (and fallback/enrich from post tags if usageCount is 0)
    const tagCountMap = new Map<string, number>();
    for (const post of allPostsRes.items) {
        for (const tag of post.tags) {
            const key = tag.toLowerCase();
            tagCountMap.set(key, (tagCountMap.get(key) || 0) + 1);
        }
    }

    const trendingTopics = popularTags.map((t) => ({
        name: t.name,
        slug: t.slug,
        count: t.usageCount && t.usageCount > 0 ? t.usageCount : (tagCountMap.get(t.name.toLowerCase()) || 1),
    }));

    // Aggregate top authors from published posts
    const authorMap = new Map<
        string,
        { name: string; username: string; avatar: string; posts: number; views: number }
    >();
    for (const post of allPostsRes.items) {
        const key = post.author.username;
        const existing = authorMap.get(key);
        if (existing) {
            existing.posts += 1;
            existing.views += post.views || 0;
        } else {
            authorMap.set(key, {
                name: post.author.name,
                username: post.author.username,
                avatar: post.author.avatar,
                posts: 1,
                views: post.views || 0,
            });
        }
    }

    const topAuthors = Array.from(authorMap.values())
        .sort((a, b) => b.posts - a.posts || b.views - a.views)
        .slice(0, 4)
        .map(({ name, username, avatar, posts }) => ({
            name,
            username,
            avatar,
            posts,
        }));

    return {
        trendingArticles,
        trendingTopics,
        topAuthors,
    };
}
