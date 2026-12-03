import { prisma } from "@/lib/prisma";
import { normalizeSlug } from "@/lib/slug";
import { postService } from "@/services/post.service";
import type { Article } from "@/types/article";
import type { SeriesItem } from "@/components/series/SeriesCard";

interface LocalPostQuery {
    offset?: number;
    limit?: number;
    sort?: "newest" | "oldest" | "popular" | "trending";
    categoryId?: string;
    tag?: string;
    authorId?: string;
    search?: string;
}

export async function getLocalPosts(
    params: LocalPostQuery = {}
): Promise<{ items: Article[]; count: number }> {
    let posts = await postService.getAllPosts();

    if (params.categoryId) {
        const categoryId = Number(params.categoryId);
        const category = Number.isSafeInteger(categoryId)
            ? await prisma.category.findUnique({ where: { id: categoryId } })
            : null;
        if (!category) return { items: [], count: 0 };
        posts = posts.filter((post) =>
            post.tags.some((tag) => normalizeSlug(tag) === normalizeSlug(category.name))
        );
    }

    if (params.tag) {
        const tag = normalizeSlug(params.tag);
        posts = posts.filter((post) =>
            post.tags.some((postTag) => normalizeSlug(postTag) === tag)
        );
    }

    if (params.authorId) {
        const authorId = Number(params.authorId);
        const author = Number.isSafeInteger(authorId)
            ? await prisma.author.findUnique({ where: { id: authorId } })
            : await prisma.author.findUnique({ where: { username: params.authorId } });
        if (!author) return { items: [], count: 0 };
        posts = posts.filter((post) => post.author.username === author.username);
    }

    if (params.search) {
        const search = params.search.toLocaleLowerCase();
        posts = posts.filter((post) =>
            [post.title, post.excerpt, post.content ?? ""]
                .some((value) => value.toLocaleLowerCase().includes(search))
        );
    }

    switch (params.sort) {
        case "oldest":
            posts.sort(
                (a, b) =>
                    new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
            );
            break;
        case "popular":
            posts.sort((a, b) => b.views - a.views);
            break;
        case "trending":
            posts.sort(
                (a, b) =>
                    b.views + b.bookmarks * 3 + b.comments * 2 -
                    (a.views + a.bookmarks * 3 + a.comments * 2)
            );
            break;
        case "newest":
        default:
            posts.sort(
                (a, b) =>
                    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
            );
    }

    const count = posts.length;
    const offset = Math.max(0, params.offset ?? 0);
    const limit = Math.max(0, params.limit ?? count);

    return { items: posts.slice(offset, offset + limit), count };
}

export async function getLocalPostBySlug(slug: string): Promise<Article | null> {
    return postService.getPostBySlug(slug);
}

export async function getLocalCategories(limit = 50) {
    const categories = await prisma.category.findMany({
        include: { _count: { select: { posts: true } } },
        orderBy: { name: "asc" },
        take: Math.max(0, limit),
    });

    return categories.map((category) => ({
        id: String(category.id),
        name: category.name,
        slug: category.slug,
        description: null,
        icon: null,
        color: null,
        postCount: category._count.posts,
    }));
}

export async function getLocalCategoryBySlug(slug: string) {
    const normalized = normalizeSlug(slug);
    if (!normalized) return null;

    const categories = await getLocalCategories(1000);
    return categories.find(
        (category) =>
            normalizeSlug(category.slug) === normalized ||
            normalizeSlug(category.name) === normalized ||
            category.slug.toLowerCase().includes(normalized)
    ) ?? null;
}

export async function getLocalPostsByCategory(slug: string): Promise<Article[]> {
    const normalized = normalizeSlug(slug);
    const { items } = await getLocalPosts({ limit: 1000 });
    return items.filter((post) =>
        post.tags.some((tag) => normalizeSlug(tag).includes(normalized))
    );
}

export async function getLocalPostsByTag(tagSlug: string): Promise<Article[]> {
    const normalized = normalizeSlug(tagSlug);
    const { items } = await getLocalPosts({ limit: 1000 });
    return items.filter((post) =>
        post.tags.some((tag) => normalizeSlug(tag) === normalized)
    );
}

export interface LocalAuthorProfile {
    author: {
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
    };
    posts: Article[];
    count: number;
}

export async function getLocalAuthorProfile(
    identifier: string,
    offset = 0,
    limit = 10
): Promise<LocalAuthorProfile | null> {
    const id = Number(identifier);
    const author = Number.isSafeInteger(id)
        ? await prisma.author.findUnique({ where: { id } })
        : await prisma.author.findUnique({ where: { username: identifier } });

    if (!author) return null;

    const allPosts = await postService.getPostsByAuthor(author.username);
    const posts = allPosts.slice(Math.max(0, offset), Math.max(0, offset) + Math.max(0, limit));

    return {
        author: {
            id: String(author.id),
            username: author.username,
            first_name: null,
            last_name: null,
            fullName: author.name,
            avatar: author.avatar,
            bio: author.bio,
            headline: null,
            socialLinks: null,
            postCount: allPosts.length,
        },
        posts,
        count: allPosts.length,
    };
}

export async function getLocalRelatedPosts(
    slug: string,
    limit = 5
): Promise<Article[]> {
    const currentPost = await getLocalPostBySlug(slug);
    if (!currentPost) return [];

    const { items } = await getLocalPosts({ limit: 1000 });
    return items
        .filter(
            (post) =>
                post.slug !== currentPost.slug &&
                post.tags.some((tag) =>
                    currentPost.tags.some(
                        (currentTag) => normalizeSlug(tag) === normalizeSlug(currentTag)
                    )
                )
        )
        .slice(0, Math.max(0, limit));
}

export async function getLocalPopularTags(limit = 10) {
    const categories = await getLocalCategories(1000);
    return categories
        .sort((a, b) => (b.postCount ?? 0) - (a.postCount ?? 0))
        .slice(0, Math.max(0, limit))
        .map((category) => ({
            id: category.id,
            name: category.name,
            slug: category.slug,
            usageCount: category.postCount,
        }));
}

export async function getLocalSeries(limit = 50): Promise<SeriesItem[]> {
    const seriesList = await prisma.series.findMany({
        include: {
            author: true,
            posts: {
                select: {
                    id: true,
                    title: true,
                    slug: true,
                    readTime: true,
                    views: true,
                },
                orderBy: { publishedAt: "asc" },
            },
        },
        orderBy: { createdAt: "desc" },
        take: Math.max(0, limit),
    });

    return seriesList.map((series) => ({
        id: String(series.id),
        title: series.title,
        slug: series.slug,
        description: series.description,
        createdAt: series.createdAt.toISOString(),
        updatedAt: series.updatedAt.toISOString(),
        author: {
            id: series.author.id,
            name: series.author.name,
            username: series.author.username,
            avatar: series.author.avatar,
        },
        postCount: series.posts.length,
        totalViews: series.posts.reduce((sum, post) => sum + post.views, 0),
        totalReadTime: series.posts.reduce((sum, post) => sum + post.readTime, 0),
        posts: series.posts.map((post) => ({
            id: String(post.id),
            title: post.title,
            slug: post.slug,
        })),
    }));
}
