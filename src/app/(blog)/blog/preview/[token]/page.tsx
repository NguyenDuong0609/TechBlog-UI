import PostPageClient from "@/components/pages/post-page";
import { fetchNestPreviewByToken } from "@/lib/nestjs-posts";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface PreviewPageProps {
    params: Promise<{ token: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PreviewPageProps): Promise<Metadata> {
    const { token } = await params;
    const article = await fetchNestPreviewByToken(token);
    if (!article) {
        return { title: "Preview Not Found" };
    }
    return {
        title: `[Preview] ${article.title}`,
        robots: { index: false, follow: false },
    };
}

export default async function PreviewPostPage({ params }: PreviewPageProps) {
    const { token } = await params;
    const article = await fetchNestPreviewByToken(token);

    if (!article) {
        notFound();
    }

    return (
        <div>
            <div className="bg-amber-500/15 border-b border-amber-500/30 text-amber-800 dark:text-amber-300 px-4 py-2 text-center text-sm font-medium">
                Chế độ xem trước bài viết chưa xuất bản (Preview Mode)
            </div>
            <PostPageClient slug={article.slug} initialArticle={article} />
        </div>
    );
}

