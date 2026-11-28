import PostPageClient from "@/components/pages/post-page";
import { fetchNestPostBySlug } from "@/lib/nestjs-posts";
import { Metadata } from "next";

interface PageProps {
    params: Promise<{ slug: string }>;
}

async function loadArticle(slug: string) {
    return fetchNestPostBySlug(slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = await loadArticle(slug);

    if (!article) {
        return {
            title: `Post: ${slug}`,
        };
    }

    return {
        title: article.title,
        description: article.excerpt || undefined,
        openGraph: {
            title: article.title,
            description: article.excerpt || undefined,
            type: "article",
        },
    };
}

export default async function ArticlePage({ params }: PageProps) {
    const { slug } = await params;
    const article = await loadArticle(slug);
    return <PostPageClient slug={slug} initialArticle={article} />;
}
