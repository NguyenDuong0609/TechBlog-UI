"use client";

import { useState, useEffect, useRef } from "react";
import { useUIStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { List, ChevronRight, Heart, Bookmark, Share2, ArrowUp, Check } from "lucide-react";

interface TOCItem {
    id: string;
    text: string;
    level: number;
}

interface TOCProps {
    items?: TOCItem[];
    content?: string;
    likes?: number;
}

export default function TableOfContents({ items: propItems, likes = 128 }: TOCProps) {
    const [items, setItems] = useState<TOCItem[]>(propItems || []);
    const [isReady, setIsReady] = useState(!!propItems);
    const [readingProgress, setReadingProgress] = useState(0);
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(likes);
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [copied, setCopied] = useState(false);
    const { tocActiveId, setTocActiveId } = useUIStore();
    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        if (propItems) {
            setItems(propItems);
            setIsReady(true);
        }
    }, [propItems]);

    useEffect(() => {
        const updateProgress = () => {
            const article = document.getElementById("article-content");
            if (!article) return;

            const rect = article.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const fullHeight = rect.height;

            const totalScrollable = fullHeight - windowHeight + 200;
            if (totalScrollable <= 0) {
                const progress = rect.top < 100 ? 100 : 0;
                setReadingProgress(progress);
                return;
            }

            const scrolledHeight = Math.max(0, -rect.top);
            const progress = Math.min(100, Math.max(0, Math.round((scrolledHeight / totalScrollable) * 100)));
            setReadingProgress(isNaN(progress) ? 0 : progress);
        };

        window.addEventListener("scroll", updateProgress, { passive: true });
        updateProgress();
        return () => window.removeEventListener("scroll", updateProgress);
    }, []);

    useEffect(() => {
        if (items.length === 0) return;

        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting);
                if (visible.length > 0) {
                    const nearest = visible.reduce((prev, curr) =>
                        Math.abs(curr.boundingClientRect.top) < Math.abs(prev.boundingClientRect.top) ? curr : prev
                    );
                    setTocActiveId(nearest.target.id);
                }
            },
            {
                rootMargin: "-100px 0px -70% 0px",
                threshold: [0, 1],
            }
        );

        items.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) {
                element.style.scrollMarginTop = "120px";
                observer.current?.observe(element);
            }
        });

        return () => observer.current?.disconnect();
    }, [items, setTocActiveId]);

    const handleLike = () => {
        if (isLiked) {
            setIsLiked(false);
            setLikeCount((prev) => prev - 1);
        } else {
            setIsLiked(true);
            setLikeCount((prev) => prev + 1);
        }
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (items.length === 0 && isReady) return null;

    if (!isReady || items.length === 0) {
        return (
            <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-none">
                <div className="flex items-center gap-2 mb-4">
                    <Skeleton className="h-4 w-4 rounded-full" />
                    <Skeleton className="h-4 w-32" />
                </div>
                <div className="space-y-3">
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-3/4" />
                    <Skeleton className="h-3 w-5/6" />
                </div>
            </div>
        );
    }

    const safeProgress = Math.max(0, Math.min(100, Math.round(readingProgress)));

    return (
        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none">
            {/* Header: Title */}
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center mb-3">
                <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                Mục lục bài viết
            </h3>

            {/* Reading Progress Bar */}
            <div className="space-y-1.5 mb-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>Tiến độ đọc</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">{safeProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-blue-600 rounded-full transition-all duration-300"
                        style={{ width: `${safeProgress}%` }}
                    />
                </div>
            </div>

            {/* Heading Tree (TOC List) */}
            <div className="relative max-h-[calc(100vh-340px)] overflow-y-auto custom-scrollbar pr-1 mb-4 space-y-1">
                <ul className="space-y-1">
                    {items.map((item) => {
                        const isActive = tocActiveId === item.id;
                        const displayText = item.text
                            .replace(/^#+\s*/, "")
                            .replace(/<[^>]*>/g, "")
                            .replace(/[*_`~]/g, "")
                            .trim();

                        return (
                            <li
                                key={item.id}
                                className={cn(
                                    "transition-all duration-150",
                                    item.level === 3 ? "pl-3 ml-2 border-l-2 border-slate-200 dark:border-slate-800" : "pl-0"
                                )}
                            >
                                <a
                                    href={`#${item.id}`}
                                    className={cn(
                                        "block py-1 text-xs transition-colors leading-relaxed line-clamp-2",
                                        isActive
                                            ? "text-blue-600 dark:text-blue-400 font-semibold"
                                            : "text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium"
                                    )}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        const element = document.getElementById(item.id);
                                        if (element) {
                                            const headerOffset = 100;
                                            const elementPosition = element.getBoundingClientRect().top;
                                            const offsetPosition = elementPosition + window.scrollY - headerOffset;
                                            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                                        }
                                    }}
                                >
                                    <div className="flex items-start gap-1.5">
                                        {item.level === 2 && (
                                            <ChevronRight
                                                className={cn(
                                                    "h-3 w-3 mt-0.5 shrink-0 transition-transform",
                                                    isActive ? "rotate-90 text-blue-600" : "text-slate-400 opacity-60"
                                                )}
                                            />
                                        )}
                                        <span>{displayText}</span>
                                    </div>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Quick Action Bar (Đáy khối mục lục) */}
            <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                {/* Like Button */}
                <button
                    type="button"
                    onClick={handleLike}
                    className={cn(
                        "h-8 px-2.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition-all",
                        isLiked
                            ? "bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/40 dark:border-rose-900/60 dark:text-rose-400"
                            : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-rose-600 hover:border-rose-300"
                    )}
                    aria-label="Thích bài viết"
                    title="Thích bài viết"
                >
                    <Heart className={cn("h-3.5 w-3.5", isLiked && "fill-current")} />
                    <span>{likeCount}</span>
                </button>

                <div className="flex items-center gap-1.5">
                    {/* Bookmark Button */}
                    <button
                        type="button"
                        onClick={() => setIsBookmarked(!isBookmarked)}
                        className={cn(
                            "w-8 h-8 rounded-full border flex items-center justify-center transition-all",
                            isBookmarked
                                ? "bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-950/40 dark:border-blue-900/60 dark:text-blue-400"
                                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:border-blue-300"
                        )}
                        aria-label="Lưu bài viết"
                        title="Lưu bài viết"
                    >
                        <Bookmark className={cn("h-3.5 w-3.5", isBookmarked && "fill-current")} />
                    </button>

                    {/* Copy Link Button */}
                    <button
                        type="button"
                        onClick={handleCopy}
                        className={cn(
                            "w-8 h-8 rounded-full border flex items-center justify-center transition-all",
                            copied
                                ? "bg-emerald-50 border-emerald-200 text-emerald-600 dark:bg-emerald-950/40 dark:border-emerald-900/60 dark:text-emerald-400"
                                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:border-blue-300"
                        )}
                        aria-label="Chia sẻ / Sao chép liên kết"
                        title={copied ? "Đã sao chép!" : "Sao chép liên kết"}
                    >
                        {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
                    </button>

                    {/* Scroll to top */}
                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:border-blue-300 transition-all"
                        aria-label="Lên đầu trang"
                        title="Lên đầu trang"
                    >
                        <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
