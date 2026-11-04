"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TableOfContents from "@/components/toc/TableOfContents";
import SeriesSidebar from "@/components/layout/SeriesSidebar";
import RelatedArticlesRow from "@/components/post/RelatedArticlesRow";
import AuthorArticlesRow from "@/components/post/AuthorArticlesRow";
import ScrollProgress from "@/components/common/ProgressBar";
import StickyActionBar from "@/components/common/StickyActions";
import ArticleEnhancer from "@/components/common/ContinueReading";
import ArticleNavigation from "@/components/post/PostNavigation";
import CodeBlockEnhancer from "@/components/common/CodeEnhancer";
import { PageTransition } from "@/components/common/PageTransition";
import Tag from "@/components/common/Tag";
import AuthorBox from "@/components/post/AuthorBox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    Clock,
    Eye,
    MessageCircle,
    Bookmark,
    Share2,
    ThumbsUp,
    MoreHorizontal,
    ChevronDown,
    List,
} from "lucide-react";
import { usePost, useCategoryPosts, useAuthorPosts } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { normalizeSlug } from "@/lib/slug";
import { mockArticles } from "@/data/mock-articles";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface PostPageClientProps {
    slug: string;
}

export default function PostPageClient({ slug }: PostPageClientProps) {
    const { data: article, isLoading } = usePost(slug);
    const [isFollowing, setIsFollowing] = useState(false);
    const [isLiked, setIsLiked] = useState(false);
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [mobileTocOpen, setMobileTocOpen] = useState(false);

    // Hooks must be at top level
    const categorySlug = article?.tags?.[0] ? normalizeSlug(article.tags[0]) : '';
    const categoryQuery = useCategoryPosts(categorySlug);
    const authorQuery = useAuthorPosts(article?.author?.username || '');

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background font-sans">
                <Header />
                <div className="container mx-auto px-4 sm:px-6 max-w-[1400px] py-10">
                    {/* Header skeleton */}
                    <div className="flex items-center gap-3 mb-5">
                        <Skeleton className="h-11 w-11 rounded-full" />
                        <div className="space-y-1.5">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-3 w-24" />
                        </div>
                    </div>
                    <Skeleton className="h-10 w-3/4 mb-2" />
                    <Skeleton className="h-10 w-1/2 mb-6" />
                    <div className="flex gap-2 mb-8">
                        <Skeleton className="h-6 w-24 rounded-lg" />
                        <Skeleton className="h-6 w-20 rounded-lg" />
                    </div>
                    <Skeleton className="h-[400px] w-full rounded-xl" />
                </div>
            </div>
        );
    }

    if (!article) {
        return (
            <div className="min-h-screen bg-background font-sans">
                <Header />
                <main className="container mx-auto px-4 py-24 text-center">
                    <div className="max-w-md mx-auto bg-card p-10 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B]">
                        <div className="text-6xl mb-4">🔍</div>
                        <h1 className="text-2xl font-bold text-foreground mb-2">Không tìm thấy bài viết</h1>
                        <p className="text-muted-foreground mb-6 text-sm">
                            Bài viết với đường dẫn{" "}
                            <code className="bg-muted px-1.5 py-0.5 rounded text-primary">/post/{slug}</code>{" "}
                            không tồn tại hoặc đã bị gỡ bỏ.
                        </p>
                        <Link href="/blog">
                            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                                Quay lại trang chủ
                            </Button>
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    const post = article;

    // Calculate dynamic adjacent posts for navigation
    const allPosts = (categoryQuery.data && categoryQuery.data.length > 1)
        ? categoryQuery.data
        : mockArticles;

    const currentIndex = allPosts.findIndex(p => p.slug === post.slug || p.id === post.id);
    const prevPost = currentIndex > 0
        ? { title: allPosts[currentIndex - 1].title, slug: allPosts[currentIndex - 1].slug }
        : { title: "Tổng quan về Container & Docker trong Cloud Native", slug: "hieu-dung-ve-logging-trong-kubernetes" };
    const nextPost = (currentIndex >= 0 && currentIndex < allPosts.length - 1)
        ? { title: allPosts[currentIndex + 1].title, slug: allPosts[currentIndex + 1].slug }
        : { title: "K8s Basic: Kubernetes Deployments & Chiến lược Zero-downtime Rollout", slug: "backend-truyen-thong-vs-backend-co-ai" };

    return (
        <div className="min-h-screen bg-background font-sans selection:bg-primary/10 selection:text-primary">
            <Header />

            <main className="border-y border-[#E2E8F0] dark:border-[#1E293B]">
                <PageTransition>
                    <div className="container mx-auto px-4 sm:px-6 max-w-[1400px]">

                        {/* ═══════════════════════════════════════════════
                            ZONE A: FULL-WIDTH ARTICLE HEADER
                            Trải dài full-width TRƯỚC KHI chia 2 cột
                            → Baseline alignment hoàn hảo giữa 2 cột
                        ═══════════════════════════════════════════════ */}
                        <div className="pt-8 sm:pt-12 pb-6 sm:pb-8 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                            {/* ── Author row ── */}
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                                <div className="flex items-start gap-3.5">
                                    <Link href={`/user/${post.author.username}`} className="shrink-0">
                                        <Avatar className="h-11 w-11 border-2 border-[#E2E8F0] dark:border-[#1E293B] cursor-pointer transition-transform hover:scale-105">
                                            <AvatarImage src={post.author.avatar} alt={post.author.name} />
                                            <AvatarFallback className="bg-secondary text-primary font-bold text-sm">
                                                {post.author.name.substring(0, 2)}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Link>
                                    <div className="flex flex-col gap-1">
                                        {/* Name + follow */}
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <Link
                                                href={`/user/${post.author.username}`}
                                                className="font-bold text-foreground hover:text-primary text-[15px] transition-colors"
                                            >
                                                {post.author.name}
                                            </Link>
                                            <button
                                                onClick={() => setIsFollowing(!isFollowing)}
                                                className={`h-6 px-2.5 text-[11px] font-bold rounded-lg border transition-all ${
                                                    isFollowing
                                                        ? "border-primary/30 text-primary bg-primary/5 hover:bg-primary/10"
                                                        : "border-primary/40 text-primary hover:bg-primary/5"
                                                }`}
                                            >
                                                {isFollowing ? "✓ Đã theo dõi" : "+ Theo dõi"}
                                            </button>
                                        </div>
                                        {/* Meta row */}
                                        <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-[12px] text-slate-400 dark:text-slate-500 font-medium">
                                            <span title={new Date(post.publishedAt).toLocaleString("vi-VN")}>
                                                {new Date(post.publishedAt).toLocaleDateString("vi-VN", {
                                                    day: 'numeric', month: 'short', year: 'numeric'
                                                })}
                                            </span>
                                            <span className="opacity-30">•</span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="h-3 w-3 shrink-0" />
                                                {post.readTime} phút đọc
                                            </span>
                                            {post.views && (
                                                <>
                                                    <span className="opacity-30">•</span>
                                                    <span className="flex items-center gap-1">
                                                        <Eye className="h-3 w-3 shrink-0" />
                                                        {post.views.toLocaleString()} lượt xem
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Quick top-right actions */}
                                <div className="flex items-center gap-1.5 shrink-0 self-start">
                                    <button
                                        onClick={() => setIsBookmarked(!isBookmarked)}
                                        className={`h-9 w-9 rounded-full flex items-center justify-center transition-all ${
                                            isBookmarked
                                                ? "text-primary bg-primary/5"
                                                : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                                        }`}
                                        aria-label="Bookmark"
                                    >
                                        <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-primary" : ""}`} />
                                    </button>
                                    <button
                                        className="h-9 w-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all"
                                        aria-label="More options"
                                    >
                                        <MoreHorizontal className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            {/* ── Article Title h1 ── */}
                            <h1 className="font-extrabold text-2xl lg:text-3xl text-slate-900 dark:text-slate-50 leading-[1.3] tracking-tight mb-5 max-w-4xl">
                                {post.title}
                            </h1>

                            {/* ── Tags ── */}
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map((tagName) => (
                                    <Tag
                                        key={tagName}
                                        name={tagName}
                                        className="px-3 py-1 text-[12px]"
                                    />
                                ))}
                            </div>
                        </div>
                        {/* END ZONE A */}

                        {/* ═══════════════════════════════════════════════
                            ZONE B: 2-COLUMN (Article Content + Sticky Sidebar)
                            Container flex với items-start
                        ═══════════════════════════════════════════════ */}
                        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start relative w-full py-8 sm:py-10">

                            {/* ── Cột trái: Nội dung bài viết ── */}
                            <article className="flex-1 w-full min-w-0 min-h-[calc(100vh-120px)]">

                                {/* Mobile-only collapsible TOC */}
                                {post.tableOfContents && post.tableOfContents.length > 0 && (
                                    <div className="lg:hidden mb-7 border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl overflow-hidden">
                                        <button
                                            onClick={() => setMobileTocOpen(v => !v)}
                                            className="w-full flex items-center justify-between px-4 py-3 bg-secondary/30 hover:bg-secondary/50 transition-colors text-sm font-semibold text-foreground"
                                        >
                                            <span className="flex items-center gap-2">
                                                <List className="h-4 w-4 text-primary" />
                                                Mục lục bài viết
                                            </span>
                                            <motion.span
                                                animate={{ rotate: mobileTocOpen ? 180 : 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="inline-flex"
                                            >
                                                <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                            </motion.span>
                                        </button>
                                        <AnimatePresence initial={false}>
                                            {mobileTocOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.25, ease: "easeInOut" }}
                                                    className="overflow-hidden"
                                                >
                                                    <ul className="px-4 py-3 bg-card space-y-2">
                                                        {post.tableOfContents.map((item) => (
                                                            <li key={item.id} className={item.level === 3 ? "ml-4" : ""}>
                                                                <a
                                                                    href={`#${item.id}`}
                                                                    onClick={() => setMobileTocOpen(false)}
                                                                    className="text-[13px] text-muted-foreground hover:text-primary transition-colors font-medium leading-relaxed block"
                                                                >
                                                                    {item.level === 3 && <span className="mr-1.5 opacity-40">↳</span>}
                                                                    {item.text.replace(/^#+\s*/, '')}
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )}

                                {/* ── Prose Content ── */}
                                <div
                                    id="article-content"
                                    className="
                                        prose prose-slate dark:prose-invert max-w-none
                                        prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-slate-900 dark:prose-headings:text-slate-100
                                        prose-h2:text-[22px] prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-[#E2E8F0] dark:prose-h2:border-[#1E293B]
                                        prose-h3:text-[18px] prose-h3:mt-8 prose-h3:mb-3
                                        prose-p:text-[15px] sm:prose-p:text-[16px] prose-p:leading-[1.85] prose-p:text-slate-700 dark:prose-p:text-slate-300
                                        prose-a:text-primary prose-a:font-semibold hover:prose-a:underline
                                        prose-strong:text-slate-900 dark:prose-strong:text-slate-100 prose-strong:font-bold
                                        prose-code:text-primary prose-code:bg-slate-100 dark:prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:font-mono prose-code:text-[13px] prose-code:before:content-none prose-code:after:content-none
                                        prose-pre:my-0 prose-pre:p-0 prose-pre:bg-transparent prose-pre:border-0 prose-pre:rounded-none prose-pre:shadow-none
                                        prose-blockquote:border-l-2 prose-blockquote:border-slate-300 dark:prose-blockquote:border-slate-600 prose-blockquote:text-slate-500 prose-blockquote:not-italic prose-blockquote:font-normal
                                        prose-ul:text-[15px] prose-ol:text-[15px]
                                        prose-li:leading-relaxed prose-li:text-slate-700 dark:prose-li:text-slate-300
                                        prose-img:rounded-xl prose-img:border prose-img:border-[#E2E8F0] dark:prose-img:border-[#1E293B] prose-img:shadow-sm
                                        "
                                    style={{ lineHeight: '1.85' }}
                                    dangerouslySetInnerHTML={{ __html: post.content || "" }}
                                />

                                {/* ── Interaction Bar ── */}
                                <div className="flex items-center justify-between bg-white dark:bg-slate-900 rounded-xl px-5 sm:px-7 py-3.5 mt-10 border border-[#E2E8F0] dark:border-[#1E293B] shadow-none crisp-border">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => setIsLiked(!isLiked)}
                                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-bold text-sm transition-colors ${
                                                isLiked
                                                    ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                                                    : "text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30"
                                            }`}
                                        >
                                            <ThumbsUp className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
                                            <span>{isLiked ? post.bookmarks + 1 : post.bookmarks}</span>
                                        </button>

                                        <button className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 px-3 py-1.5 rounded-lg font-bold text-sm transition-colors">
                                            <MessageCircle className="w-4 h-4" />
                                            <span>{post.comments}</span>
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => setIsBookmarked(!isBookmarked)}
                                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-bold text-sm transition-colors ${
                                                isBookmarked
                                                    ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                                                    : "text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30"
                                            }`}
                                            aria-label="Lưu bài viết"
                                        >
                                            <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-primary" : ""}`} />
                                            <span className="hidden sm:inline text-xs font-semibold">Lưu</span>
                                        </button>
                                        <button className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 px-3 py-1.5 rounded-lg font-bold text-sm transition-colors">
                                            <Share2 className="w-4 h-4" />
                                            <span className="hidden sm:inline text-xs font-semibold">Chia sẻ</span>
                                        </button>
                                    </div>
                                </div>

                                {/* ── Article Navigation ── */}
                                <div className="mt-5">
                                    <ArticleNavigation
                                        prev={prevPost}
                                        next={nextPost}
                                    />
                                </div>
                            </article>

                            {/* ── Cột phải: Sidebar neo sticky (w-full lg:w-[360px] sticky top-20 self-start) ── */}
                            <aside className="hidden lg:block w-full lg:w-[360px] shrink-0 sticky top-20 self-start">
                                <div className="flex flex-col gap-6 w-full">
                                    {/* Series bài viết (nếu có) */}
                                    {post.series && (
                                        <SeriesSidebar
                                            series={post.series}
                                            currentArticleId={post.id}
                                        />
                                    )}

                                    {/* Mục lục bài viết (TOC) + Quick Action Bar */}
                                    <TableOfContents
                                        items={post.tableOfContents}
                                        likes={post.bookmarks}
                                    />
                                </div>
                            </aside>
                        </div>
                        {/* END ZONE B */}
                    </div>

                    {/* ═══════════════════════════════════════════════
                        ZONE C: FOOTER — Author Box + Related Grids
                    ═══════════════════════════════════════════════ */}
                    <div className="border-t border-[#E2E8F0] dark:border-[#1E293B] mt-4">
                        <div className="container mx-auto px-4 sm:px-6 max-w-[1400px] py-12 sm:py-16 space-y-14">
                            <AuthorBox author={post.author} />
                            <RelatedArticlesRow articles={categoryQuery.data || []} />
                            <AuthorArticlesRow authorName={post.author.name} articles={authorQuery.data || []} />
                        </div>
                    </div>
                </PageTransition>
            </main>

            <Footer />
            <ScrollProgress />
            <CodeBlockEnhancer />
            <StickyActionBar likes={post.bookmarks} comments={post.comments} />
            <ArticleEnhancer slug={post.slug} />
        </div>
    );
}
