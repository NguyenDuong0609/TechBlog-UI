"use client";

import Link from "next/link";
import { useState } from "react";
import { Series } from "@/types/article";
import { cn } from "@/lib/utils";
import { CheckCircle2, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

interface SeriesSidebarProps {
    series: Series;
    currentArticleId: string;
}

export default function SeriesSidebar({ series, currentArticleId }: SeriesSidebarProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const totalArticles = series.articles.length;
    const currentIndex = Math.max(
        1,
        series.articles.findIndex((a) => a.id === currentArticleId || a.slug === currentArticleId) + 1
    );
    const progressPct = Math.round((currentIndex / totalArticles) * 100);

    // Nếu series có > 4 bài và chưa mở rộng -> chỉ hiển thị 4 bài đầu
    const visibleArticles = isExpanded ? series.articles : series.articles.slice(0, 4);

    return (
        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-sm overflow-hidden h-auto">
            {/* Header: Title + count badge */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-4 bg-blue-600 rounded-full" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                        Series bài viết
                    </h3>
                </div>
                <span className="px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 rounded-full border border-blue-200/60 dark:border-blue-800/60 font-mono">
                    {currentIndex}/{totalArticles}
                </span>
            </div>

            {/* Series Name */}
            <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100 mb-2 line-clamp-1 leading-snug">
                {series.title}
            </h4>

            {/* Progress Bar */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mb-3.5">
                <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                />
            </div>

            {/* Danh sách bài viết (Có giới hạn max-h-[260px] và scrollbar mảnh khi mở rộng) */}
            <div
                className={cn(
                    "flex flex-col gap-1.5 transition-all pr-1",
                    isExpanded
                        ? "max-h-[260px] overflow-y-auto"
                        : "max-h-none overflow-visible"
                )}
            >
                {visibleArticles.map((article, index) => {
                    const originalIndex = series.articles.findIndex((a) => a.id === article.id);
                    const idx = originalIndex !== -1 ? originalIndex : index;
                    const isActive = article.id === currentArticleId || article.slug === currentArticleId;
                    const isPast = idx < currentIndex - 1;

                    return (
                        <Link
                            key={article.id}
                            href={`/blog/post/${article.slug}`}
                            className={cn(
                                "flex items-start gap-2.5 p-2 rounded-xl text-xs transition-all",
                                isActive
                                    ? "bg-blue-50/90 dark:bg-blue-950/50 border border-blue-200 text-blue-700 dark:text-blue-300 font-semibold"
                                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-blue-600 dark:hover:text-blue-400 border border-transparent"
                            )}
                        >
                            <span
                                className={cn(
                                    "w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-mono mt-0.5",
                                    isActive
                                        ? "bg-blue-600 text-white font-bold"
                                        : isPast
                                        ? "bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-semibold"
                                        : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                                )}
                            >
                                {isPast ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                ) : (
                                    idx + 1
                                )}
                            </span>

                            <div className="flex-1 min-w-0">
                                <span className="line-clamp-2 leading-relaxed">
                                    {article.title}
                                </span>
                                {isActive && (
                                    <span className="block text-[10px] text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                                        ● Đang đọc
                                    </span>
                                )}
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* Nút Xem tất cả / Thu gọn nếu danh sách > 4 bài */}
            {totalArticles > 4 && (
                <button
                    type="button"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-center text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                    <span>{isExpanded ? "Thu gọn danh sách" : `Xem toàn bộ ${totalArticles} bài`}</span>
                    {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                    )}
                </button>
            )}

            {/* Link Xem trang Series */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 mt-2 text-center">
                <Link
                    href="/series"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                    <span>Khám phá các Series khác</span>
                    <ArrowRight className="h-3 w-3" />
                </Link>
            </div>
        </div>
    );
}
