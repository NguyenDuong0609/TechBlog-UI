"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Article } from "@/types/article";
import { Clock, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, animate, PanInfo } from "framer-motion";

interface SimpleArticle {
    id: string;
    title: string;
    slug: string;
    readTime: number;
    publishedAt: string;
    excerpt?: string;
    tags?: string[];
    views?: number;
    comments?: number;
    bookmarks?: number;
    author?: {
        name: string;
        avatar?: string;
        username?: string;
    };
}

interface ArticleCarouselProps {
    articles: SimpleArticle[] | Partial<Article>[];
    title?: string;
    titleContent?: React.ReactNode;
    viewAllLink?: string;
    autoplayInterval?: number;
}

const STRIDE_GAP = 16;
const DEFAULT_AUTOPLAY = 5000;

export default function ArticleCarousel({
    articles,
    title,
    titleContent,
    viewAllLink,
    autoplayInterval = DEFAULT_AUTOPLAY,
}: ArticleCarouselProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    // Start with a safe SSR-friendly default width (300px) to prevent 0px collapse
    const [itemWidth, setItemWidth] = useState(300);
    const [visibleItems, setVisibleItems] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const x = useMotionValue<number>(0);

    const updateMetrics = useCallback(() => {
        if (!containerRef.current) return;
        const containerWidth = containerRef.current.offsetWidth;
        if (containerWidth === 0) return; // Guard: skip 0-width frames

        let items = 1;
        if (window.matchMedia("(min-width: 1024px)").matches) items = 4;
        else if (window.matchMedia("(min-width: 768px)").matches) items = 3;
        else if (window.matchMedia("(min-width: 640px)").matches) items = 2;

        setVisibleItems(items);
        const width = Math.max(280, (containerWidth - (items - 1) * STRIDE_GAP) / items);
        setItemWidth(width);
    }, []);

    useEffect(() => {
        updateMetrics();
        window.addEventListener("resize", updateMetrics);
        return () => window.removeEventListener("resize", updateMetrics);
    }, [updateMetrics]);

    const maxIndex = Math.max(0, articles.length - visibleItems);
    const stride = itemWidth + STRIDE_GAP;

    // Smooth slide animation
    const slideTo = useCallback((index: number) => {
        const clamped = Math.min(Math.max(index, 0), maxIndex);
        setCurrentIndex(clamped);
        animate(x, -clamped * stride, { duration: 0.4, ease: "easeInOut" });
    }, [maxIndex, stride, x]);

    useEffect(() => {
        if (!isDragging && itemWidth > 0) {
            animate(x, -currentIndex * stride, { duration: 0.35, ease: "easeInOut" });
        }
    }, [currentIndex, isDragging, itemWidth, stride, x]);

    // Autoplay
    useEffect(() => {
        if (isPaused || isDragging || articles.length <= visibleItems) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => {
                const next = prev >= maxIndex ? 0 : prev + 1;
                animate(x, -next * stride, { duration: 0.4, ease: "easeInOut" });
                return next;
            });
        }, autoplayInterval);

        return () => clearInterval(timer);
    }, [isPaused, isDragging, maxIndex, visibleItems, articles.length, autoplayInterval, stride, x]);

    const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        setIsDragging(false);
        const { offset, velocity } = info;
        const swipe = Math.abs(offset.x) > 50 && Math.abs(velocity.x) > 300;

        if (swipe) {
            const direction = offset.x > 0 ? -1 : 1;
            slideTo(currentIndex + direction);
        } else {
            const index = Math.round(-x.get() / stride);
            slideTo(index);
        }
    };

    if (!articles.length) return null;

    const canGoPrev = currentIndex > 0;
    const canGoNext = currentIndex < maxIndex;

    return (
        <section className="space-y-5">
            {/* ── Section header with arrow nav ── */}
            <div className="flex items-center justify-between px-0.5">
                {/* Title */}
                <div>
                    {titleContent ?? (
                        title && (
                            <h2 className="text-base sm:text-[17px] font-bold text-foreground tracking-tight">
                                {title}
                            </h2>
                        )
                    )}
                </div>

                {/* Controls: prev/next + view all */}
                <div className="flex items-center gap-2 shrink-0">
                    {viewAllLink && (
                        <Link
                            href={viewAllLink}
                            className="hidden sm:block text-[11px] font-bold text-primary hover:text-primary/70 uppercase tracking-wider transition-colors mr-1"
                        >
                            Tất cả
                        </Link>
                    )}

                    {/* Prev button */}
                    <button
                        onClick={() => slideTo(currentIndex - 1)}
                        disabled={!canGoPrev}
                        aria-label="Bài trước"
                        className={cn(
                            "w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-150",
                            canGoPrev
                                ? "border-[#E2E8F0] dark:border-[#1E293B] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600"
                                : "border-[#E2E8F0]/40 dark:border-[#1E293B]/40 text-slate-300 dark:text-slate-700 cursor-not-allowed"
                        )}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>

                    {/* Next button */}
                    <button
                        onClick={() => slideTo(currentIndex + 1)}
                        disabled={!canGoNext}
                        aria-label="Bài tiếp"
                        className={cn(
                            "w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-150",
                            canGoNext
                                ? "border-[#E2E8F0] dark:border-[#1E293B] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600"
                                : "border-[#E2E8F0]/40 dark:border-[#1E293B]/40 text-slate-300 dark:text-slate-700 cursor-not-allowed"
                        )}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </div>

            {/* ── Carousel viewport ── */}
            <div
                ref={containerRef}
                className="relative w-full overflow-hidden"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <motion.div
                    className="flex touch-pan-y"
                    style={{ x, gap: STRIDE_GAP }}
                    drag="x"
                    dragElastic={0.04}
                    dragConstraints={{ left: -maxIndex * stride, right: 0 }}
                    onDragStart={() => setIsDragging(true)}
                    onDragEnd={handleDragEnd}
                    whileTap={{ cursor: "grabbing" }}
                >
                    {articles.map((article: SimpleArticle | Partial<Article>) => {
                        const tag = article.tags?.[0] ? `#${article.tags[0]}` : '#Tech';
                        const excerpt = article.excerpt || "Khám phá chi tiết các giải pháp, kỹ thuật và phân tích chuyên sâu trong bài viết này...";
                        const authorName = article.author?.name || "Tác giả";
                        const authorAvatar = article.author?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${authorName}`;
                        const formattedViews = article.views !== undefined
                            ? (article.views >= 1000 ? `${(article.views / 1000).toFixed(1)}k` : `${article.views}`)
                            : "2.4k";
                        const formattedDate = article.publishedAt
                            ? new Date(article.publishedAt).toLocaleDateString("vi-VN", {
                                day: "numeric",
                                month: "short",
                            })
                            : "Gần đây";

                        return (
                            <motion.div
                                key={article.id}
                                whileHover={{ y: -4 }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                // flex-shrink-0 + explicit minWidth/maxWidth prevent card collapse
                                className="flex-shrink-0 h-[260px]"
                                style={{
                                    width: itemWidth > 0 ? itemWidth : undefined,
                                    minWidth: 280,
                                    maxWidth: 400,
                                    flex: itemWidth > 0 ? undefined : "0 0 300px",
                                }}
                            >
                                <Link
                                    href={`/blog/post/${article.slug}`}
                                    className="h-full flex flex-col justify-between p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-md group"
                                    draggable={false}
                                    onClick={(e) => {
                                        if (isDragging) e.preventDefault();
                                    }}
                                >
                                    {/* ── Top: Category Tag & Date ── */}
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                                                {tag}
                                            </span>
                                            <span className="text-xs text-slate-400">
                                                {formattedDate}
                                            </span>
                                        </div>

                                        {/* ── Title ── */}
                                        <h4
                                            className="text-[15px] font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug mt-2.5 mb-2"
                                            title={article.title}
                                        >
                                            {article.title}
                                        </h4>

                                        {/* ── Excerpt / Teaser ── */}
                                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                                            {excerpt}
                                        </p>
                                    </div>

                                    {/* ── Footer Row: Author & Metadata ── */}
                                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500">
                                        <div className="flex items-center gap-1.5 min-w-0">
                                            <img
                                                src={authorAvatar}
                                                alt={authorName}
                                                className="w-5 h-5 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                                            />
                                            <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate max-w-[100px]">
                                                {authorName}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0 text-slate-400 dark:text-slate-500">
                                            <span className="flex items-center gap-1" title="Thời lượng đọc">
                                                <Clock className="w-3 h-3 text-slate-400" />
                                                {article.readTime || 5}p
                                            </span>
                                            <span>•</span>
                                            <span className="flex items-center gap-1" title="Lượt xem">
                                                <Eye className="w-3 h-3 text-slate-400" />
                                                {formattedViews}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>

            {/* ── Dot indicators ── */}
            {maxIndex > 0 && (
                <div className="flex justify-center gap-1.5 pt-1">
                    {Array.from({ length: Math.ceil(articles.length / visibleItems) }).map((_, pageIndex) => {
                        const targetIndex = pageIndex * visibleItems;
                        const isActive = currentIndex >= targetIndex && currentIndex < targetIndex + visibleItems;
                        return (
                            <button
                                key={pageIndex}
                                className={cn(
                                    "h-1.5 rounded-full transition-all duration-300",
                                    isActive
                                        ? "bg-primary w-6"
                                        : "bg-slate-200 dark:bg-slate-700 w-1.5 hover:bg-slate-300 dark:hover:bg-slate-600"
                                )}
                                onClick={() => slideTo(targetIndex)}
                                aria-label={`Trang ${pageIndex + 1}`}
                            />
                        );
                    })}
                </div>
            )}
        </section>
    );
}
