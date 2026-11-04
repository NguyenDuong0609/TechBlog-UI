"use client";

import Link from "next/link";
import { Series } from "@/types/article";
import { cn } from "@/lib/utils";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface SeriesSidebarProps {
    series: Series;
    currentArticleId: string;
}

export default function SeriesSidebar({ series, currentArticleId }: SeriesSidebarProps) {
    const totalArticles = series.articles.length;
    const currentIndex = Math.max(1, series.articles.findIndex((a) => a.id === currentArticleId || a.slug === currentArticleId) + 1);
    const progressPct = Math.round((currentIndex / totalArticles) * 100);

    return (
        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-none">
            {/* Header: Title + count badge */}
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center">
                    <span className="h-4 w-1 bg-blue-600 rounded-full mr-2.5 inline-block" />
                    Series bài viết
                </h3>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-800/60 font-mono">
                    {currentIndex}/{totalArticles}
                </span>
            </div>

            {/* Series Name */}
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-3.5 line-clamp-2 leading-snug">
                {series.title}
            </p>

            {/* Progress Bar */}
            <div className="space-y-1.5 mb-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>Tiến độ</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">{progressPct}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-blue-600 rounded-full transition-all duration-500"
                        style={{ width: `${progressPct}%` }}
                    />
                </div>
            </div>

            {/* Articles List */}
            <div className="space-y-1.5 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
                {series.articles.map((article, index) => {
                    const isActive = article.id === currentArticleId || article.slug === currentArticleId;
                    const isPast = index < currentIndex - 1;

                    return (
                        <Link
                            key={article.id}
                            href={`/blog/post/${article.slug}`}
                            className={cn(
                                "flex items-start gap-2.5 p-2.5 rounded-xl transition-all text-xs",
                                isActive
                                    ? "bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/60 font-semibold text-blue-700 dark:text-blue-300"
                                    : "text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            )}
                        >
                            <div className="shrink-0 mt-0.5 flex items-center justify-center w-4">
                                {isActive ? (
                                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                                ) : isPast ? (
                                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
                                ) : (
                                    <span className="text-[11px] font-mono opacity-50">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="line-clamp-2 leading-relaxed">
                                    {article.title}
                                </p>
                                {isActive && (
                                    <span className="inline-block text-[10px] text-blue-600 dark:text-blue-400 font-semibold mt-1">
                                        ● Đang đọc
                                    </span>
                                )}
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* View Full Series Link */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 mt-3 text-center">
                <Link
                    href="/series"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                    <span>Xem toàn bộ series</span>
                    <ArrowRight className="h-3 w-3" />
                </Link>
            </div>
        </div>
    );
}
